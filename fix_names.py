import os

MAX_BYTES = 180  # Safely under Linux's 255-byte limit

# Rename deepest paths first so parent renames don't break child paths
for root, dirs, files in os.walk('.', topdown=False):
    if '.git' in root.split(os.sep):
        continue
    for name in files + dirs:
        if len(name.encode('utf-8')) <= MAX_BYTES:
            continue
        stem, ext = os.path.splitext(name) if os.path.isfile(os.path.join(root, name)) else (name, '')
        # Trim character-by-character until under MAX_BYTES
        while len((stem + ext).encode('utf-8')) > MAX_BYTES and len(stem) > 1:
            stem = stem[:-1]
        new_name = stem.rstrip(' ._—-') + ext
        old_path = os.path.join(root, name)
        new_path = os.path.join(root, new_name)
        # Avoid collisions
        i = 1
        while os.path.exists(new_path):
            candidate = f"{stem.rstrip(' ._—-')}_{i}{ext}"
            new_path = os.path.join(root, candidate)
            i += 1
        print(f"Renaming:\n  {old_path}\n-> {new_path}\n")
        os.rename(old_path, new_path)