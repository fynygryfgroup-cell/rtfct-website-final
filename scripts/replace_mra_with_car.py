#!/usr/bin/env python3
"""
Replace all instances of "Cryptographic Attestation Record" with "Cryptographic Attestation Record"
and all instances of "CAR" with "CAR" across the codebase.

This script performs case-insensitive replacements and handles:
- Whole words: CAR, Cryptographic Attestation Record
- Abbreviations in various cases: CAR, car, Car
- Parts of identifiers: CarRecord -> CarRecord
"""

import os
import re
from pathlib import Path

# Directories to process
REPOS = [
    "/Users/anthonyleavitt/SOVEREIGN_BUILD.nosync/Developer/in-development/rtfct-website",
    "/Users/anthonyleavitt/SOVEREIGN_BUILD.nosync/Developer/in-development/rtfct-connect",
    "/Users/anthonyleavitt/SOVEREIGN_BUILD.nosync/Developer/in-development/eco-portal",
]

# File extensions to process
EXTENSIONS = {
    ".tsx", ".ts", ".jsx", ".js", ".md", ".mdx", ".json", ".txt", ".html", ".css", ".scss", ".sass",
    ".py", ".yaml", ".yml", ".toml", ".cfg", ".config", ".env", ".xml"
}

# Patterns to replace (case-insensitive)
# We need to be careful with CAR - it could be part of other words
# Strategy: replace "Cryptographic Attestation Record" first, then "CAR" as whole word or in identifiers

PATTERNS = [
    # Full phrase replacement (case-insensitive)
    (r'Cryptographic Attestation Record', 'Cryptographic Attestation Record'),
    (r'Cryptographic Attestation Record', 'Cryptographic Attestation Record'),
    
    # CAR as standalone word (case-insensitive) - but NOT as part of a larger word
    # We'll use word boundaries
]

def should_skip_file(filepath: Path) -> bool:
    """Check if file should be skipped."""
    # Skip node_modules, .git, build artifacts, etc.
    parts = filepath.parts
    skip_dirs = {'node_modules', '.git', '.next', 'dist', 'build', '__pycache__', '.pnp'}
    for part in parts:
        if part.startswith('.') and part != '.env':
            return True
        if part in skip_dirs:
            return True
    return False

def replace_in_file(filepath: Path):
    """Replace all occurrences in a single file."""
    try:
        content = filepath.read_text(encoding='utf-8')
        original_content = content
        
        # Track if we made any changes
        changed = False
        
        # Pattern 1: Replace "Cryptographic Attestation Record" and variants (case-insensitive)
        pattern1 = re.compile(r'machine[- ]readable[- ]artifact', re.IGNORECASE)
        if pattern1.search(content):
            content = pattern1.sub('Cryptographic Attestation Record', content)
            changed = True
            print(f"  Replaced 'Cryptographic Attestation Record' in {filepath}")
        
        # Pattern 2: Replace "CAR" as whole word (case-insensitive)
        # This handles: CAR, car, Car, etc.
        # But NOT: CARCompliance (where CAR is part of a larger word)
        # We'll do this in two passes:
        # First pass: replace standalone CAR (with word boundaries)
        pattern2 = re.compile(r'\bMRA\b', re.IGNORECASE)
        if pattern2.search(content):
            # We need to preserve the case pattern
            # If it's all uppercase, replace with CAR
            # If it's mixed case, we need to figure out the pattern
            def replace_car(match):
                matched = match.group()
                # Preserve the case pattern
                if matched.isupper():
                    return 'CAR'
                elif matched.islower():
                    return 'car'
                elif matched.istitle():
                    return 'Car'
                else:
                    # Mixed case - just use CAR
                    return 'CAR'
            
            content = pattern2.sub(replace_car, content)
            changed = True
            print(f"  Replaced standalone CAR in {filepath}")
        
        # Pattern 3: Replace CAR at the beginning of identifiers
        # e.g., CarRecord, carRecord, CAR_RECORD
        # We need to be careful here - only replace if it's at the start
        pattern3 = re.compile(r'\b([Mm][Rr][Aa])([a-zA-Z0-9_])', re.IGNORECASE)
        if pattern3.search(content):
            def replace_car_prefix(match):
                prefix = match.group(1)
                rest = match.group(2)
                # Replace the prefix with Car (capitalized)
                if prefix.isupper():
                    return 'CAR' + rest
                elif prefix.islower():
                    return 'car' + rest
                elif prefix.istitle():
                    return 'Car' + rest
                else:
                    return 'Car' + rest
            
            content = pattern3.sub(replace_car_prefix, content)
            changed = True
            print(f"  Replaced CAR prefix in identifiers in {filepath}")
        
        # Pattern 4: Replace in strings like "car-" or "-car-"
        pattern4 = re.compile(r'([^a-zA-Z0-9])([Mm][Rr][Aa])([^a-zA-Z0-9])', re.IGNORECASE)
        if pattern4.search(content):
            def replace_car_standalone(match):
                before = match.group(1)
                car = match.group(2)
                after = match.group(3)
                if car.isupper():
                    return before + 'CAR' + after
                elif car.islower():
                    return before + 'car' + after
                elif car.istitle():
                    return before + 'Car' + after
                else:
                    return before + 'CAR' + after
            
            content = pattern4.sub(replace_car_standalone, content)
            changed = True
            print(f"  Replaced CAR in standalone patterns in {filepath}")
        
        # Only write if changed
        if changed and content != original_content:
            filepath.write_text(content, encoding='utf-8')
            return True
        return False
        
    except Exception as e:
        print(f"  ERROR processing {filepath}: {e}")
        return False

def main():
    """Main function to process all repositories."""
    print("=" * 80)
    print("CAR -> CAR Replacement Script")
    print("=" * 80)
    print()
    
    total_files = 0
    changed_files = 0
    
    for repo in REPOS:
        print(f"Processing repository: {repo}")
        print("-" * 80)
        
        repo_path = Path(repo)
        if not repo_path.exists():
            print(f"  Repository not found: {repo}")
            continue
        
        # Walk through all files
        for filepath in repo_path.rglob('*'):
            if filepath.is_file():
                # Check extension
                if filepath.suffix.lower() in EXTENSIONS:
                    if should_skip_file(filepath):
                        continue
                    
                    total_files += 1
                    if replace_in_file(filepath):
                        changed_files += 1
        
        print()
    
    print("=" * 80)
    print(f"Summary:")
    print(f"  Total files processed: {total_files}")
    print(f"  Files changed: {changed_files}")
    print("=" * 80)

if __name__ == '__main__':
    main()
