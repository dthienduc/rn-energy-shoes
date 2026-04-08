#!/bin/bash
# ==============================================================================
# Check Docs Freshness
# Kiểm tra tree.txt và project-analysis.md có bị outdated hay không.
#
# Logic:
#   1. So sánh thời gian modified của docs vs các file trong src/
#   2. Kiểm tra git diff nếu có commit hash được lưu
#   3. Output: FRESH / OUTDATED / MISSING cho mỗi file
#
# Usage: bash check-docs-freshness.sh [PROJECT_ROOT]
# ==============================================================================

set -euo pipefail

PROJECT_ROOT="${1:-.}"
DOCS_DIR="$PROJECT_ROOT/.agent/docs"
TREE_FILE="$DOCS_DIR/tree.txt"
ANALYSIS_FILE="$DOCS_DIR/project-analysis.md"
FRESHNESS_FILE="$DOCS_DIR/.freshness.json"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Tracked directories and files that affect freshness
WATCH_DIRS=("src" "lib" "app")
WATCH_FILES=("package.json" "tsconfig.json" "babel.config.js" "metro.config.js")

# ==============================================================================
# Helper functions
# ==============================================================================

get_file_mtime() {
  local file="$1"
  if [[ -f "$file" ]]; then
    if [[ "$(uname)" == "Darwin" ]]; then
      stat -f "%m" "$file"
    else
      stat -c "%Y" "$file"
    fi
  else
    echo "0"
  fi
}

get_latest_src_mtime() {
  local latest=0
  for dir in "${WATCH_DIRS[@]}"; do
    local full_path="$PROJECT_ROOT/$dir"
    if [[ -d "$full_path" ]]; then
      local dir_latest
      if [[ "$(uname)" == "Darwin" ]]; then
        dir_latest=$(find "$full_path" -type f \( -name "*.js" -o -name "*.ts" -o -name "*.tsx" -o -name "*.jsx" -o -name "*.json" \) -exec stat -f "%m" {} \; 2>/dev/null | sort -rn | head -1)
      else
        dir_latest=$(find "$full_path" -type f \( -name "*.js" -o -name "*.ts" -o -name "*.tsx" -o -name "*.jsx" -o -name "*.json" \) -exec stat -c "%Y" {} \; 2>/dev/null | sort -rn | head -1)
      fi
      if [[ -n "$dir_latest" ]] && [[ "$dir_latest" -gt "$latest" ]]; then
        latest=$dir_latest
      fi
    fi
  done

  for file in "${WATCH_FILES[@]}"; do
    local full_path="$PROJECT_ROOT/$file"
    local file_mtime
    file_mtime=$(get_file_mtime "$full_path")
    if [[ "$file_mtime" -gt "$latest" ]]; then
      latest=$file_mtime
    fi
  done

  echo "$latest"
}

count_src_files() {
  local count=0
  for dir in "${WATCH_DIRS[@]}"; do
    local full_path="$PROJECT_ROOT/$dir"
    if [[ -d "$full_path" ]]; then
      local dir_count
      dir_count=$(find "$full_path" -type f \( -name "*.js" -o -name "*.ts" -o -name "*.tsx" -o -name "*.jsx" \) 2>/dev/null | wc -l | tr -d ' ')
      count=$((count + dir_count))
    fi
  done
  echo "$count"
}

get_git_head() {
  if git -C "$PROJECT_ROOT" rev-parse HEAD 2>/dev/null; then
    return 0
  fi
  echo "unknown"
}

format_time() {
  local timestamp="$1"
  if [[ "$timestamp" == "0" ]]; then
    echo "N/A"
  elif [[ "$(uname)" == "Darwin" ]]; then
    date -r "$timestamp" "+%Y-%m-%d %H:%M:%S"
  else
    date -d "@$timestamp" "+%Y-%m-%d %H:%M:%S"
  fi
}

time_ago() {
  local timestamp="$1"
  local now
  now=$(date +%s)
  local diff=$((now - timestamp))

  if [[ "$diff" -lt 60 ]]; then
    echo "${diff}s ago"
  elif [[ "$diff" -lt 3600 ]]; then
    echo "$((diff / 60))m ago"
  elif [[ "$diff" -lt 86400 ]]; then
    echo "$((diff / 3600))h ago"
  else
    echo "$((diff / 86400))d ago"
  fi
}

# ==============================================================================
# Main check
# ==============================================================================

echo "========================================"
echo "  📋 Docs Freshness Check"
echo "========================================"
echo ""

LATEST_SRC_MTIME=$(get_latest_src_mtime)
CURRENT_FILE_COUNT=$(count_src_files)
GIT_HEAD=$(get_git_head)

echo "📁 Project: $PROJECT_ROOT"
echo "🕒 Latest src change: $(format_time "$LATEST_SRC_MTIME") ($(time_ago "$LATEST_SRC_MTIME"))"
echo "📊 Source files count: $CURRENT_FILE_COUNT"
echo "🔀 Git HEAD: ${GIT_HEAD:0:8}"
echo ""

# --- Check tree.txt ---
TREE_STATUS="MISSING"
TREE_MTIME="0"
if [[ -f "$TREE_FILE" ]]; then
  TREE_MTIME=$(get_file_mtime "$TREE_FILE")
  if [[ "$TREE_MTIME" -ge "$LATEST_SRC_MTIME" ]]; then
    TREE_STATUS="FRESH"
  else
    TREE_STATUS="OUTDATED"
  fi
fi

# --- Check project-analysis.md ---
ANALYSIS_STATUS="MISSING"
ANALYSIS_MTIME="0"
if [[ -f "$ANALYSIS_FILE" ]]; then
  ANALYSIS_MTIME=$(get_file_mtime "$ANALYSIS_FILE")
  if [[ "$ANALYSIS_MTIME" -ge "$LATEST_SRC_MTIME" ]]; then
    ANALYSIS_STATUS="FRESH"
  else
    ANALYSIS_STATUS="OUTDATED"
  fi
fi

# --- Check saved freshness data for file count changes ---
SAVED_FILE_COUNT=0
if [[ -f "$FRESHNESS_FILE" ]]; then
  # Simple JSON parsing with grep/sed
  SAVED_FILE_COUNT=$(grep '"file_count"' "$FRESHNESS_FILE" 2>/dev/null | sed 's/[^0-9]//g' || echo "0")
fi

FILE_COUNT_CHANGED=false
if [[ "$SAVED_FILE_COUNT" -gt 0 ]] && [[ "$SAVED_FILE_COUNT" -ne "$CURRENT_FILE_COUNT" ]]; then
  FILE_COUNT_CHANGED=true
  # If files were added/removed, both docs are outdated
  if [[ "$TREE_STATUS" == "FRESH" ]]; then
    TREE_STATUS="OUTDATED"
  fi
  if [[ "$ANALYSIS_STATUS" == "FRESH" ]]; then
    ANALYSIS_STATUS="OUTDATED"
  fi
fi

# --- Display results ---
echo "----------------------------------------"

if [[ "$TREE_STATUS" == "FRESH" ]]; then
  echo -e "  tree.txt:             ${GREEN}✅ FRESH${NC} ($(time_ago "$TREE_MTIME"))"
elif [[ "$TREE_STATUS" == "OUTDATED" ]]; then
  echo -e "  tree.txt:             ${YELLOW}⚠️  OUTDATED${NC} ($(time_ago "$TREE_MTIME"))"
else
  echo -e "  tree.txt:             ${RED}❌ MISSING${NC}"
fi

if [[ "$ANALYSIS_STATUS" == "FRESH" ]]; then
  echo -e "  project-analysis.md:  ${GREEN}✅ FRESH${NC} ($(time_ago "$ANALYSIS_MTIME"))"
elif [[ "$ANALYSIS_STATUS" == "OUTDATED" ]]; then
  echo -e "  project-analysis.md:  ${YELLOW}⚠️  OUTDATED${NC} ($(time_ago "$ANALYSIS_MTIME"))"
else
  echo -e "  project-analysis.md:  ${RED}❌ MISSING${NC}"
fi

if [[ "$FILE_COUNT_CHANGED" == true ]]; then
  echo ""
  echo -e "  ${YELLOW}📊 File count changed: $SAVED_FILE_COUNT → $CURRENT_FILE_COUNT${NC}"
fi

echo "----------------------------------------"

# --- Recommendations ---
echo ""
NEEDS_REGEN=false

if [[ "$TREE_STATUS" != "FRESH" ]]; then
  NEEDS_REGEN=true
  echo "👉 Chạy sk6-project-tree-generator để cập nhật tree.txt"
fi

if [[ "$ANALYSIS_STATUS" != "FRESH" ]]; then
  NEEDS_REGEN=true
  echo "👉 Chạy sk7-project-feature-analyzer để cập nhật project-analysis.md"
fi

if [[ "$NEEDS_REGEN" == false ]]; then
  echo "✅ Tất cả docs đều up-to-date. Sẵn sàng code!"
fi

# --- Save current freshness state ---
mkdir -p "$DOCS_DIR"
cat > "$FRESHNESS_FILE" << EOF
{
  "checked_at": "$(date -u +"%Y-%m-%dT%H:%M:%SZ")",
  "git_head": "$GIT_HEAD",
  "file_count": $CURRENT_FILE_COUNT,
  "latest_src_mtime": $LATEST_SRC_MTIME,
  "tree_status": "$TREE_STATUS",
  "analysis_status": "$ANALYSIS_STATUS"
}
EOF

echo ""

# --- Exit code for scripting ---
# 0 = all fresh, 1 = something outdated/missing
if [[ "$TREE_STATUS" == "FRESH" ]] && [[ "$ANALYSIS_STATUS" == "FRESH" ]]; then
  exit 0
else
  exit 1
fi
