#!/bin/bash

# ============================================================
#  Social Media Video Organiser
#  Finds CapCut exports and organises them into one clean folder
#  Author: Claude Code
# ============================================================

set -euo pipefail

# ---------- CONFIG ----------
DEST="$HOME/Videos/Social Media Videos"
PREVIEW_ONLY=true   # set to false to actually move files
# ----------------------------

BOLD='\033[1m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
RED='\033[0;31m'
NC='\033[0m'

echo ""
echo -e "${BOLD}=================================================${NC}"
echo -e "${BOLD}   Social Media Video Organiser${NC}"
echo -e "${BOLD}=================================================${NC}"
echo ""

# ---- Ask user if they want preview or live run ----
echo -e "${YELLOW}Run mode:${NC}"
echo "  [1] Preview only (show what WOULD happen — safe)"
echo "  [2] Live run    (actually move/copy files)"
echo ""
read -rp "Choose [1/2]: " MODE_CHOICE
if [[ "$MODE_CHOICE" == "2" ]]; then
    PREVIEW_ONLY=false
    echo ""
    echo -e "${RED}LIVE MODE — files will be moved.${NC}"
else
    PREVIEW_ONLY=true
    echo ""
    echo -e "${GREEN}PREVIEW MODE — nothing will be changed.${NC}"
fi
echo ""

# ---- Search locations ----
SEARCH_DIRS=(
    "$HOME/Desktop"
    "$HOME/Downloads"
    "$HOME/Movies"
    "$HOME/Documents"
    "$HOME/Library/Containers/com.lemon.lvsoftware/Data/Documents"
    "$HOME/Library/Containers/com.lemon.lv/Data/Documents"
    "$HOME/Library/Containers/com.lemon.lvsoftware/Data/Movies"
    "$HOME/Library/Mobile Documents/com~apple~CloudDocs"
)

VIDEO_EXTS=("mp4" "mov" "m4v" "avi" "mkv" "MP4" "MOV" "M4V")

echo -e "${CYAN}Scanning for video files...${NC}"
echo ""

# ---- Collect all video files ----
declare -a ALL_VIDEOS=()

for DIR in "${SEARCH_DIRS[@]}"; do
    if [[ -d "$DIR" ]]; then
        for EXT in "${VIDEO_EXTS[@]}"; do
            while IFS= read -r -d '' FILE; do
                ALL_VIDEOS+=("$FILE")
            done < <(find "$DIR" -maxdepth 6 -name "*.$EXT" -print0 2>/dev/null)
        done
    fi
done

if [[ ${#ALL_VIDEOS[@]} -eq 0 ]]; then
    echo -e "${RED}No video files found in common locations.${NC}"
    echo "Try adjusting SEARCH_DIRS in this script to point to where your videos live."
    exit 1
fi

echo -e "${GREEN}Found ${#ALL_VIDEOS[@]} video file(s).${NC}"
echo ""

# ---- Categorise by folder name / file name keywords ----
categorise_video() {
    local FILE="$1"
    local FNAME
    FNAME=$(basename "$FILE" | tr '[:upper:]' '[:lower:]')
    local DNAME
    DNAME=$(dirname "$FILE" | tr '[:upper:]' '[:lower:]')

    if   echo "$FNAME$DNAME" | grep -qE "tiktok|tik.tok|tt_"; then
        echo "TikTok"
    elif echo "$FNAME$DNAME" | grep -qE "reel|reels|instagram|ig_|ig "; then
        echo "Instagram Reels"
    elif echo "$FNAME$DNAME" | grep -qE "short|yt_short|youtube short"; then
        echo "YouTube Shorts"
    elif echo "$FNAME$DNAME" | grep -qE "youtube|yt_"; then
        echo "YouTube"
    elif echo "$FNAME$DNAME" | grep -qE "facebook|fb_"; then
        echo "Facebook"
    elif echo "$FNAME$DNAME" | grep -qE "linkedin|li_"; then
        echo "LinkedIn"
    else
        # Use creation date to organise uncategorised videos
        echo "Unsorted"
    fi
}

# ---- Display what will happen ----
echo -e "${BOLD}Destination folder:${NC} $DEST"
echo ""
echo -e "${BOLD}--- File plan ---${NC}"
echo ""

declare -A CATEGORY_COUNTS

for VIDEO in "${ALL_VIDEOS[@]}"; do
    CATEGORY=$(categorise_video "$VIDEO")
    FNAME=$(basename "$VIDEO")

    # Get file size
    SIZE=$(du -sh "$VIDEO" 2>/dev/null | cut -f1)

    # Get creation/modification date
    DATE=$(stat -f "%Sm" -t "%Y-%m-%d" "$VIDEO" 2>/dev/null || date -r "$VIDEO" "+%Y-%m-%d" 2>/dev/null || echo "unknown")

    echo -e "  ${CYAN}[$CATEGORY]${NC}  $FNAME  ${YELLOW}($SIZE, $DATE)${NC}"
    echo "    From: $VIDEO"
    echo "    To:   $DEST/$CATEGORY/$FNAME"
    echo ""

    CATEGORY_COUNTS[$CATEGORY]=$((${CATEGORY_COUNTS[$CATEGORY]:-0} + 1))
done

# ---- Summary ----
echo -e "${BOLD}--- Summary ---${NC}"
echo ""
for CAT in "${!CATEGORY_COUNTS[@]}"; do
    echo -e "  ${GREEN}${CATEGORY_COUNTS[$CAT]} video(s)${NC} → $DEST/$CAT/"
done
echo ""

# ---- Execute if live mode ----
if [[ "$PREVIEW_ONLY" == false ]]; then
    echo -e "${YELLOW}Creating folder structure...${NC}"

    for CAT in "${!CATEGORY_COUNTS[@]}"; do
        mkdir -p "$DEST/$CAT"
    done

    echo -e "${YELLOW}Moving files...${NC}"
    MOVED=0
    SKIPPED=0

    for VIDEO in "${ALL_VIDEOS[@]}"; do
        CATEGORY=$(categorise_video "$VIDEO")
        FNAME=$(basename "$VIDEO")
        DESTFILE="$DEST/$CATEGORY/$FNAME"

        if [[ -f "$DESTFILE" ]]; then
            echo -e "  ${YELLOW}SKIP (exists):${NC} $FNAME"
            ((SKIPPED++))
        else
            cp "$VIDEO" "$DESTFILE"
            echo -e "  ${GREEN}COPIED:${NC} $FNAME → $DEST/$CATEGORY/"
            ((MOVED++))
        fi
    done

    echo ""
    echo -e "${GREEN}Done! $MOVED file(s) copied, $SKIPPED skipped (already existed).${NC}"
    echo ""
    echo -e "${BOLD}Your organised folder:${NC} $DEST"
    echo ""
    echo -e "${YELLOW}Tip:${NC} Once you've checked everything looks right in $DEST,"
    echo "you can manually delete the originals (this script only COPIES, never deletes)."

else
    echo -e "${GREEN}Preview complete. No files were changed.${NC}"
    echo ""
    echo "To run for real, re-run this script and choose option [2]."
fi

echo ""
echo -e "${BOLD}=================================================${NC}"
echo ""
