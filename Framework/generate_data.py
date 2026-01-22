import os
import json

root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = []

categories = {
    "01_Basics": "Fundamental Concepts",
    "02_OOP": "Object Oriented Programming",
    "03_File_Handling": "File Management",
    "04_Modules": "Libraries & Frameworks",
    "05_Matplotlib": "Data Visualization",
    "07_DSA": "Data Structures & Algorithms",
    "08_Databases": "Database Integration",
    "08_Machine_Learning": "Machine Learning",
    "09_Reference": "Python Reference",
    "10_How_To": "Common Examples",
    "11_UI_Libraries": "UI Libraries",
    "12_Integration": "Language Integration"
}

for folder in sorted(os.listdir(root_dir)):
    folder_path = os.path.join(root_dir, folder)
    
    # Skip Framework folder, hidden folders, and non-directories
    if not os.path.isdir(folder_path) or folder == "Framework" or folder.startswith("."):
        continue
        
    # Get friendly name from dictionary or format folder name
    display_name = categories.get(folder)
    if not display_name:
        # e.g., "05_My_Folder" -> "My Folder"
        parts = folder.split("_", 1)
        display_name = parts[1].replace("_", " ") if len(parts) > 1 else folder.replace("_", " ")

    category_info = {
        "name": display_name,
        "slug": folder,
        "items": []
    }
    
    # Scan files in folder
    for file in sorted(os.listdir(folder_path)):
        if file.endswith(".py"):
            file_path = os.path.join(folder_path, file)
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    content = f.read()
                
                # Extract description from docstring if it exists
                description = "Example for " + file.split("_", 1)[-1].replace(".py", "").replace("_", " ")
                if '"""' in content:
                    docstring = content.split('"""')[1].strip()
                    if docstring:
                        description = docstring.split('\n')[0]
                
                category_info["items"].append({
                    "title": file.split("_", 1)[-1].replace(".py", "").replace("_", " "),
                    "filename": file,
                    "description": description,
                    "code": content
                })
            except Exception as e:
                print(f"Error reading {file}: {e}")
    
    # Only add categories that actually have items
    if category_info["items"]:
        data.append(category_info)

with open(os.path.join(root_dir, "Framework", "data.js"), "w", encoding="utf-8") as f:
    f.write("const pythonData = ")
    f.write(json.dumps(data, indent=4))
    f.write(";")

print("data.js generated successfully!")
