import os
import shutil

# Remove all files from the target directory and its subdirectories
target_dir = r"../ESP32-HWOTP/data/www"
for root, dirs, files in os.walk(target_dir):
    for file_name in files:
        file_path = os.path.join(root, file_name)
        print(f"Removing {file_path}")
        os.remove(file_path)

# Copy specific files from the source directory (including .gz files) to the target directory
source_dir = r"./dist"
file_extensions = (".gz", ".html", ".svg")
for root, dirs, files in os.walk(source_dir):
    for file_name in files:
        if file_name.endswith(file_extensions):
            source_file = os.path.join(root, file_name)
            target_file = os.path.join(target_dir, os.path.relpath(source_file, source_dir))
            os.makedirs(os.path.dirname(target_file), exist_ok=True)
            print(f"Copying {source_file} to {target_file}")
            shutil.copy2(source_file, target_file)
