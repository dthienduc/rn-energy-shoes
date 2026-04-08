#!/usr/bin/env bash
# ============================================================================
# Project Tree Generator
# Generates a beautiful directory tree in text-art format.
#
# Usage:
#   bash generate-tree.sh <PROJECT_ROOT> [OUTPUT_FILE] [OPTIONS]
#
# Options:
#   --src-depth N        Depth for src/lib folders (default: 4)
#   --other-depth N      Depth for other folders (default: 1)
#   --show-files         Show files (not just folders)
#   --exclude PATTERN    Additional exclude pattern (can be used multiple times)
#   --include-all        Don't exclude anything
# ============================================================================

set -eo pipefail

# ─── Defaults ────────────────────────────────────────────────────────────────
SRC_DEPTH=4
OTHER_DEPTH=1
SHOW_FILES=false
INCLUDE_ALL=false
EXTRA_EXCLUDES=()

# ─── Default exclude patterns ────────────────────────────────────────────────
DEFAULT_EXCLUDES=(
  # Version control
  ".git"

  # Node.js / JavaScript
  "node_modules"
  ".cache"
  ".tmp"
  "dist"
  "build"
  "coverage"
  ".parcel-cache"
  ".next"
  ".nuxt"

  # Mobile - iOS
  "Pods"
  "DerivedData"
  "xcuserdata"

  # Mobile - Android
  ".gradle"
  ".cxx"

  # IDE & OS
  ".idea"
  ".vscode"
  ".DS_Store"
  "__pycache__"
  ".mypy_cache"
  ".pytest_cache"

  # Flutter
  ".dart_tool"
  ".flutter-plugins"
  ".flutter-plugins-dependencies"

  # Python
  ".venv"
  "venv"
  "__pycache__"
  "*.egg-info"

  # Ruby
  "vendor"

  # Misc
  ".metro-health-check*"
  "*.hprof"
  ".agent"
)

# ─── Parse arguments ─────────────────────────────────────────────────────────
PROJECT_ROOT="${1:-.}"
shift || true

OUTPUT_FILE=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --src-depth)
      SRC_DEPTH="$2"; shift 2 ;;
    --other-depth)
      OTHER_DEPTH="$2"; shift 2 ;;
    --show-files)
      SHOW_FILES=true; shift ;;
    --exclude)
      EXTRA_EXCLUDES+=("$2"); shift 2 ;;
    --include-all)
      INCLUDE_ALL=true; shift ;;
    *)
      if [[ -z "$OUTPUT_FILE" ]]; then
        OUTPUT_FILE="$1"
      fi
      shift ;;
  esac
done

# Resolve absolute path
PROJECT_ROOT="$(cd "$PROJECT_ROOT" && pwd)"

# Default output file
if [[ -z "$OUTPUT_FILE" ]]; then
  OUTPUT_FILE="${PROJECT_ROOT}/.agent/docs/tree.txt"
fi

# Ensure output directory exists
mkdir -p "$(dirname "$OUTPUT_FILE")"

# ─── Build exclude list ──────────────────────────────────────────────────────
ALL_EXCLUDES=()
if [[ "$INCLUDE_ALL" == "false" ]]; then
  ALL_EXCLUDES=("${DEFAULT_EXCLUDES[@]}")
  if [[ ${#EXTRA_EXCLUDES[@]} -gt 0 ]]; then
    ALL_EXCLUDES+=("${EXTRA_EXCLUDES[@]}")
  fi
fi

# ─── Detect "deep scan" directories ─────────────────────────────────────────
# These directories get scanned with SRC_DEPTH instead of OTHER_DEPTH
DEEP_SCAN_DIRS=("src" "lib" "app" "packages" "modules")

# ─── Check if a name should be excluded ──────────────────────────────────────
should_exclude() {
  local name="$1"
  for pattern in "${ALL_EXCLUDES[@]}"; do
    # Simple wildcard matching
    case "$name" in
      $pattern) return 0 ;;
    esac
  done
  return 1
}

# ─── Check if a directory is a "deep scan" directory ─────────────────────────
is_deep_scan_dir() {
  local name="$1"
  for d in "${DEEP_SCAN_DIRS[@]}"; do
    if [[ "$name" == "$d" ]]; then
      return 0
    fi
  done
  return 1
}

# ─── Get max depth for a directory ───────────────────────────────────────────
get_max_depth() {
  local name="$1"
  if is_deep_scan_dir "$name"; then
    echo "$SRC_DEPTH"
  else
    echo "$OTHER_DEPTH"
  fi
}

# ─── Determine if item is a "shallow" top-level folder ──────────────────────
# node_modules, android, ios — show only folder name, no children
SHALLOW_FOLDERS=("node_modules" "android" "ios" ".circleci" ".git" ".github")

is_shallow_folder() {
  local name="$1"
  for f in "${SHALLOW_FOLDERS[@]}"; do
    if [[ "$name" == "$f" ]]; then
      return 0
    fi
  done
  return 1
}

# ─── Main recursive tree function ───────────────────────────────────────────
# Arguments: directory, prefix, current_depth, max_depth, is_root_level
generate_tree() {
  local dir="$1"
  local prefix="$2"
  local current_depth="$3"
  local max_depth="$4"

  # Collect subdirectories and files
  local dirs=()
  local files=()

  # Use nullglob to handle empty directories
  shopt -s nullglob

  # Collect visible + hidden items
  for item in "$dir"/* "$dir"/.*; do
    local basename="$(basename "$item")"

    # Skip . and ..
    [[ "$basename" == "." || "$basename" == ".." ]] && continue

    # Check exclude
    if should_exclude "$basename"; then
      continue
    fi

    if [[ -d "$item" ]]; then
      dirs+=("$basename")
    elif [[ -f "$item" ]]; then
      files+=("$basename")
    fi
  done

  shopt -u nullglob

  # Sort directories and files alphabetically (case-insensitive)
  IFS=$'\n' dirs=($(printf '%s\n' "${dirs[@]}" 2>/dev/null | sort -f)); unset IFS
  IFS=$'\n' files=($(printf '%s\n' "${files[@]}" 2>/dev/null | sort -f)); unset IFS

  # Build combined list: directories first, then files
  local items=()
  local item_types=()

  for d in "${dirs[@]}"; do
    items+=("$d")
    item_types+=("dir")
  done

  if [[ "$SHOW_FILES" == "true" ]]; then
    for f in "${files[@]}"; do
      items+=("$f")
      item_types+=("file")
    done
  fi

  local total=${#items[@]}

  for i in "${!items[@]}"; do
    local name="${items[$i]}"
    local type="${item_types[$i]}"
    local is_last=$([[ $((i + 1)) -eq $total ]] && echo true || echo false)

    # Choose connector
    local connector="├── "
    local child_prefix="│   "
    if [[ "$is_last" == "true" ]]; then
      connector="└── "
      child_prefix="    "
    fi

    if [[ "$type" == "dir" ]]; then
      echo "${prefix}${connector}${name}/"

      # Determine if we should recurse
      local should_recurse=true

      # Shallow folders: don't recurse
      if is_shallow_folder "$name"; then
        should_recurse=false
      fi

      # Check depth limit
      if [[ $current_depth -ge $max_depth ]]; then
        should_recurse=false
      fi

      if [[ "$should_recurse" == "true" ]]; then
        # Calculate max depth for children
        local child_max_depth=$max_depth
        generate_tree "$dir/$name" "${prefix}${child_prefix}" $((current_depth + 1)) "$child_max_depth"
      fi
    else
      echo "${prefix}${connector}${name}"
    fi
  done
}

# ─── Generate the tree ───────────────────────────────────────────────────────
{
  echo "."

  # Collect root-level items
  shopt -s nullglob

  root_dirs=()
  root_files=()

  for item in "$PROJECT_ROOT"/* "$PROJECT_ROOT"/.*; do
    basename="$(basename "$item")"
    [[ "$basename" == "." || "$basename" == ".." ]] && continue

    if should_exclude "$basename"; then
      continue
    fi

    if [[ -d "$item" ]]; then
      root_dirs+=("$basename")
    elif [[ -f "$item" ]]; then
      root_files+=("$basename")
    fi
  done

  shopt -u nullglob

  # Sort
  IFS=$'\n' root_dirs=($(printf '%s\n' "${root_dirs[@]}" 2>/dev/null | sort -f)); unset IFS
  IFS=$'\n' root_files=($(printf '%s\n' "${root_files[@]}" 2>/dev/null | sort -f)); unset IFS

  # Build combined root items
  root_items=()
  root_types=()

  for d in "${root_dirs[@]}"; do
    root_items+=("$d")
    root_types+=("dir")
  done

  # Always show files at root level
  for f in "${root_files[@]}"; do
    root_items+=("$f")
    root_types+=("file")
  done

  total=${#root_items[@]}

  for i in "${!root_items[@]}"; do
    name="${root_items[$i]}"
    type="${root_types[$i]}"
    is_last=$([[ $((i + 1)) -eq $total ]] && echo true || echo false)

    connector="├── "
    child_prefix="│   "
    if [[ "$is_last" == "true" ]]; then
      connector="└── "
      child_prefix="    "
    fi

    if [[ "$type" == "dir" ]]; then
      echo "${connector}${name}/"

      # Determine recursion
      should_recurse=true

      if is_shallow_folder "$name"; then
        should_recurse=false
      fi

      if [[ "$should_recurse" == "true" ]]; then
        max_d=$(get_max_depth "$name")
        generate_tree "$PROJECT_ROOT/$name" "${child_prefix}" 1 "$max_d"
      fi
    else
      echo "${connector}${name}"
    fi
  done

} > "$OUTPUT_FILE"

echo "✅ Tree generated successfully!"
echo "📄 Output: $OUTPUT_FILE"
echo "📊 Lines: $(wc -l < "$OUTPUT_FILE" | tr -d ' ')"
