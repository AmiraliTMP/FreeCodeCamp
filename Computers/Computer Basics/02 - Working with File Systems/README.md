# Working with File Systems

**Course:** freeCodeCamp – Responsive Web Design v9  
**Section:** Computer Basics  
**Topic:** Working with File Systems  
**Lessons:** 6  
**Total Quiz Questions:** 18

---

## Table of Contents

1. [File Management Applications](#1-file-management-applications)
2. [File Naming Best Practices](#2-file-naming-best-practices)
3. [File and Folder Organization](#3-file-and-folder-organization)
4. [Creating, Moving, and Deleting Files](#4-creating-moving-and-deleting-files)
5. [Searching for Files and Folders](#5-searching-for-files-and-folders)
6. [Common File Types in Web Applications](#6-common-file-types-in-web-applications)
7. [Key Takeaways](#7-key-takeaways)

---

# 1. File Management Applications

**Original lesson:** [How Can You Use File Management Applications on Your Computer?](https://www.freecodecamp.org/learn/responsive-web-design-v9/lecture-working-with-file-systems/how-can-you-use-file-management-applications-on-your-computer)

A file management application is a program that helps users store, organize, search, browse, and manage files and folders on a computer.

Modern operating systems include built-in file managers that provide graphical interfaces for working with the file system.

## 1.1 Windows File Explorer

**File Explorer** is the default file management application in Windows.

It allows users to:

- Browse files and folders.
- Search for files and directories.
- Create, copy, move, rename, and delete items.
- Access local drives and connected storage devices.
- Organize frequently used folders.

### Opening File Explorer

You can open File Explorer by:

- Selecting it from the Start menu.
- Pressing the Windows logo key and searching for File Explorer.
- Using the keyboard shortcut `Windows + E`.

### Pinning a Folder to Quick Access

To make a folder easier to access:

1. Locate the folder in File Explorer.
2. Right-click it.
3. Select **Pin to Quick access**.

The folder will appear in the Quick access area, allowing you to reach it more quickly.

### Moving a File or Folder

To move an item:

1. Select the file or folder.
2. Choose **Cut**.
3. Navigate to the destination folder.
4. Choose **Paste**.

The keyboard shortcuts are:

| Action | Windows Shortcut |
| ------ | ---------------- |
| Cut    | `Ctrl + X`       |
| Copy   | `Ctrl + C`       |
| Paste  | `Ctrl + V`       |

Cutting and pasting transfers the item to its new location. Copying and pasting creates another copy while keeping the original.

## 1.2 macOS Finder

**Finder** is the default file management application on macOS.

It provides access to local and remote files and includes features such as:

- Browsing and searching files.
- Previewing documents and other files.
- Organizing items with colored tags.
- Accessing frequently used folders through the sidebar.
- Creating Smart Folders.

You can open Finder by clicking its icon in the Dock.

### Using Finder Tags

Tags help you categorize files and folders.

To apply a tag:

1. Select a file or folder in Finder.
2. Right-click the item.
3. Select **Tags...**.
4. Choose an existing colored tag or create a custom one.

To find tagged items, select the corresponding colored tag near the bottom of the Finder sidebar. You can also search for a tag by its color name.

### Using Smart Folders

A **Smart Folder** is a collection of files that Finder organizes dynamically according to criteria defined by the user.

You can define conditions such as:

- File type.
- Date created or modified.
- Keywords.
- Other searchable file properties.

Unlike an ordinary folder, a Smart Folder does not simply contain files manually placed inside it. Instead, it displays files that match its saved search criteria.

For example, you could create a Smart Folder that displays all PDF files modified within the last month.

## 1.3 Windows File Explorer vs. macOS Finder

| Feature                 | Windows File Explorer               | macOS Finder               |
| ----------------------- | ----------------------------------- | -------------------------- |
| Default file manager    | File Explorer                       | Finder                     |
| Quick access to folders | Quick access                        | Favorites sidebar          |
| Search                  | File Explorer and Windows Search    | Finder and Spotlight       |
| Tags                    | Supported through Windows features  | Built-in colored tags      |
| Smart Folders           | No direct Finder-equivalent feature | Supported                  |
| File operations         | Copy, cut, paste, rename, delete    | Copy, move, rename, delete |

### Quiz Questions

**Question 1: What is the default file management application on a Windows computer?**

- Finder — Incorrect. Finder is the default file manager for macOS, not Windows.
- Smart Folders — Incorrect. Smart Folders are a Finder organization feature, not a Windows file management application.
- **File Explorer — Correct.** File Explorer is the built-in Windows application for browsing and managing files and folders.
- Spotlight — Incorrect. Spotlight is a macOS search tool.

**Question 2: How can you pin a folder in File Explorer on a Windows computer?**

- **Right-click the folder and select "Pin to Quick access." — Correct.** This adds the folder to Quick access so it can be reached more conveniently.
- Press Ctrl + Pin. — Incorrect. There is no standard Windows keyboard shortcut called Ctrl + Pin.
- There is no option to pin a folder. — Incorrect. File Explorer provides a Pin to Quick access option.
- Drag the folder to the taskbar. — Incorrect. This is not the standard procedure described in the lesson for pinning a folder to Quick access.

**Question 3: On a Mac, how do you access the Finder?**

- **Click on the Finder icon in the Dock. — Correct.** Finder is accessible from its icon in the macOS Dock.
- Press Command + Find. — Incorrect. This is not a standard macOS shortcut for opening Finder.
- Go to the Start menu. — Incorrect. The Start menu is a Windows interface element.
- Open the Spotlight search. — Incorrect. Spotlight is a search tool; it is not the standard way described in the lesson to access Finder.

---

# 2. File Naming Best Practices

**Original lesson:** [What Are Best Practices for Naming Files for Web Applications?](https://www.freecodecamp.org/learn/responsive-web-design-v9/lecture-working-with-file-systems/what-are-best-practices-for-naming-files-for-web-applications)

When building web applications, file names should be understandable, descriptive, consistent, and easy to maintain.

Good file names help developers understand a project's structure without having to open every file.

## 2.1 Use Descriptive Names

A file name should communicate the purpose or content of the file.

**Bad example:**

```text
index1234.html
```

This name does not explain what the page contains. It could represent a products page, a blog page, or something else.

**Better example:**

```text
about-us.html
```

This name clearly communicates that the file is likely to contain information about the website or organization.

Other examples of descriptive file names:

```text
products.html
contact.html
user-profile.html
shopping-cart.html
```

## 2.2 Avoid Spaces in File Names

The lesson recommends using hyphens (`-`) instead of spaces to separate words.

For example:

```text
about us.html
```

is less suitable than:

```text
about-us.html
```

Spaces in file names can require URL encoding when those files are accessed through a web address. Using hyphens makes file names and URLs easier to read and work with.

## 2.3 Understand the Purpose of index.html

`index.html` is a common default file name for the main page of a website.

When a user visits a website's root URL, the web server often looks for a default document such as `index.html`.

For example:

```text
https://example.com/
```

may load:

```text
index.html
```

The server can also be configured to use another default document, so `index.html` is a convention rather than an absolute requirement.

## 2.4 Avoid Unnecessary Special Characters

Avoid mixing unnecessary punctuation, symbols, and numbers into file names.

**Bad example:**

```text
file-1!@.html
```

The name is difficult to understand and does not describe the file's purpose.

**Better examples:**

```text
about-us.html
product-details.html
contact.html
```

Meaningful numbers can still be useful, such as a year or version number:

```text
annual-report-2026.pdf
api-v2.js
```

The goal is not to eliminate every number or punctuation mark. It is to avoid unnecessary characters that make names confusing.

## 2.5 Follow Language and Team Conventions

Different programming languages and development environments may have their own naming conventions.

For example, a project may use:

- `camelCase`
- `PascalCase`
- `snake_case`
- `kebab-case`

When working with a team, follow its established naming conventions and style guide.

When working independently, consult official documentation and maintain consistency throughout the project.

### Quiz Questions

**Question 1: Which of the following is a bad example for naming an HTML file?**

- `index.html` — Incorrect. This is a common and meaningful name for a website's main page.
- `about-us.html` — Incorrect. This is descriptive and uses a hyphen to separate words.
- **file-1!@.html — Correct.** It contains unnecessary punctuation and does not communicate the file's purpose.
- `products.html` — Incorrect. This is a clear and descriptive name.

**Question 2: What does the index.html file commonly represent?**

- **The default main page of a website. — Correct.** Web servers commonly use `index.html` as the default document when a visitor accesses a website's root directory.
- A database file used to store user information. — Incorrect. Database files store structured data; `index.html` is an HTML document.
- A configuration file for server settings. — Incorrect. Server configuration files use different formats and serve a different purpose.
- A script file for running server-side code. — Incorrect. Server-side scripts use language-specific file extensions, such as `.js`, `.php`, or `.py`.

**Question 3: Why are unnecessary special characters not recommended for file names?**

- They make files incompatible with all operating systems. — Incorrect. Special characters do not automatically make files incompatible with every operating system.
- **They make it difficult to understand what the file is about. — Correct.** Unnecessary symbols and punctuation reduce readability and make file names less descriptive.
- They lead to frequent software crashes. — Incorrect. Unnecessary punctuation in a file name does not inherently cause software crashes.
- They make it impossible to transfer files between computers. — Incorrect. Files containing special characters can often be transferred, although certain characters may cause compatibility or URL-handling issues.

---

# 3. File and Folder Organization

**Original lesson:** [What Are Best Practices for File/Folder Organization in Web Applications?](https://www.freecodecamp.org/learn/responsive-web-design-v9/lecture-working-with-file-systems/what-are-best-practices-for-file-folder-organization-in-web-applications)

Organizing files and folders is an important part of building maintainable web applications.

A well-organized project makes it easier to locate resources, understand the codebase, and collaborate with other developers.

## 3.1 Understanding the Project Root

Consider this example project structure:

```text
.
├── assets/
│   ├── images/
│   │   ├── logo.png
│   │   ├── banner.jpg
│   │   └── icons.svg
│   └── fonts/
│       ├── custom-font.woff
│       └── custom-font.woff2
├── css/
│   ├── main.css
│   ├── about.css
│   └── contact.css
├── index.html
├── about.html
├── contact.html
└── README.md
```

The single dot (`.`) at the top represents the current directory. In this example, it represents the project's root directory.

The **project root** is the top-level directory of a project. It acts as the starting point for the project and contains the other files and directories.

A **directory** is another name for a folder.

## 3.2 The assets Directory

The `assets` directory contains resources used by the application.

Examples include:

- Images.
- Fonts.
- Icons.
- Other static resources.

In this example, the `assets` directory contains two subdirectories:

```text
assets/
├── images/
└── fonts/
```

The `images` directory stores image files, while the `fonts` directory stores font resources.

## 3.3 The css Directory

The `css` directory stores the project's CSS stylesheets.

For example:

```text
css/
├── main.css
├── about.css
└── contact.css
```

Each file can contain styles for a particular page or part of the application.

A directory named `stylesheets` may also be used for this purpose.

## 3.4 HTML Files

The HTML files represent the pages of the website.

```text
index.html
about.html
contact.html
```

- `index.html` represents the homepage.
- `about.html` represents the About page.
- `contact.html` represents the Contact page.

## 3.5 README.md

A `README.md` file provides useful information about a project.

It commonly explains:

- What the project does.
- How to install or run it.
- How to use the application.
- Dependencies and requirements.
- License information.
- Contribution guidelines.

The `.md` extension stands for Markdown, a lightweight markup language used to create structured documentation.

Markdown supports:

- Headings and subheadings.
- Paragraphs.
- Lists.
- Links.
- Images.
- Code blocks.
- Tables.

For example:

```markdown
# My Web Application

A simple web application built with HTML, CSS, and JavaScript.

## Installation

Clone the repository and open the project.

## Features

- Responsive layout
- Interactive components
- Accessible navigation
```

## 3.6 Why Project Organization Matters

A consistent folder structure helps developers:

1. Find files quickly.
2. Separate different types of resources.
3. Understand the purpose of each directory.
4. Maintain and expand the application.
5. Collaborate with other developers more effectively.

The structure shown in this lesson is an example, not a universal rule. Larger applications may use different structures based on their frameworks, architecture, and team conventions.

### Quiz Questions

**Question 1: What is the assets directory used for in a web application?**

- It's used to store server log files to monitor web application performance. — Incorrect. Server logs are diagnostic records and are generally stored in dedicated logging locations.
- **It's used to store files such as images, fonts, and other resources. — Correct.** The assets directory commonly contains static resources used by the application.
- It's used to store scripts and tools for testing the web application. — Incorrect. Test scripts and testing tools are usually organized in test-related directories or separate development dependencies.
- It's used to hold third-party libraries and frameworks. — Incorrect. Third-party dependencies are commonly managed through package managers and directories such as `node_modules`, rather than the general assets directory described here.

**Question 2: What is a README.md file commonly used for in a project?**

- It's used to store personal information and data collected from users. — Incorrect. User information belongs in application data storage, not project documentation.
- It's used to define the structure and schema of the project's database. — Incorrect. Database schemas are usually defined in database-specific files, migrations, or modeling tools.
- **It's used to provide useful information about the project. — Correct.** A README explains the project's purpose, installation, usage, and other relevant information.
- It's used to track and document issues and bugs found in the project. — Incorrect. Issues and bugs are generally tracked through issue trackers or dedicated bug-reporting systems.

**Question 3: What does the project root represent in a project?**

- It represents the default folder where downloaded files are saved. — Incorrect. This describes a download location, not the root of a project.
- It holds cached files and data to speed up system operations. — Incorrect. Cache directories store temporary or reusable data.
- It contains logs and diagnostic information about system performance. — Incorrect. This describes a logging or diagnostics directory.
- **The top-level directory that serves as the starting point for a project and contains all other directories and files within it. — Correct.** The project root is the highest-level directory in the project's structure.

---

# 4. Creating, Moving, and Deleting Files

**Original lesson:** [How Can You Create, Move, and Delete Files and Folders Using Explorer/Finder?](https://www.freecodecamp.org/learn/responsive-web-design-v9/lecture-working-with-file-systems/how-to-create-move-and-delete-files-and-folders-using-explorer-finder)

File management involves more than browsing and searching. Developers also need to know how to create, rename, move, and delete files and folders.

Windows File Explorer and macOS Finder provide graphical tools for performing these operations.

## 4.1 Using File Explorer on Windows

### Creating Files

To create a file:

1. Open File Explorer.
2. Navigate to the folder where you want the file.
3. Select **New** in the toolbar.
4. Choose the type of file you want to create.

You can also create files using the applications designed to edit them.

For example, a text editor can create a text document.

![Windows File Explorer showing the New button and a New Text Document option.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-1.png)

![A new text document selected inside the freeCodeCamp Files folder.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-2.png)

After creating a file, Windows assigns it a default name. You can rename it.

![A text document with the filename demo.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-3.png)

### Creating Folders

You can create a folder by:

1. Selecting **New** in the toolbar.
2. Choosing **Folder**.

Alternatively, right-click an empty area inside the current folder, select **New**, and then select **Folder**.

![Windows File Explorer showing a newly created folder.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-4.png)

### Renaming Files and Folders

To rename an item:

1. Select the file or folder.
2. Select **Rename** in the toolbar.
3. Enter the new name.
4. Press Enter to confirm.

You can also right-click the item and select **Rename**.

The keyboard shortcut is:

| Action | Windows Shortcut |
| ------ | ---------------- |
| Rename | `F2`             |

![Windows File Explorer toolbar showing the Rename option.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-5.png)

### Moving Files and Folders

There are several ways to move items in File Explorer.

**Method 1: Drag and drop**

You can drag a file or folder into its destination folder when the destination is available as a tab.

**Method 2: Cut and paste**

1. Select the file or folder.
2. Select **Cut**.
3. Open the destination folder.
4. Select **Paste**.

![Windows File Explorer toolbar showing the Cut option.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-6.png)

![Windows File Explorer toolbar showing the Paste option.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-7.png)

Remember:

- **Cut + Paste:** Moves the original item.
- **Copy + Paste:** Creates a duplicate and keeps the original.

### Deleting Files and Folders

To delete an item:

1. Select the file or folder.
2. Click the Delete or Trash option in the toolbar.

You can also right-click the item and select **Delete**.

![Windows File Explorer toolbar showing the Delete option.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-8.png)

Deleted items are sent to the **Recycle Bin**. Emptying the Recycle Bin permanently removes its contents from the computer.

## 4.2 Using Finder on macOS

Finder is the default file manager on macOS.

### Creating Files

Unlike Windows File Explorer, Finder does not provide a built-in general-purpose command to create arbitrary files directly.

Instead, open an application that can create the type of file you need.

For example, to create a plain text file:

1. Open TextEdit.
2. Select **Format → Make Plain Text**.
3. Create your document.
4. Open the File menu.
5. Select **Save**.
6. Enter a file name and choose a location.

You can open TextEdit through Launchpad by searching for it.

![The macOS Launchpad icon.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-9.png)

![Launchpad search showing the TextEdit application.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-10.png)

![TextEdit displaying an empty document.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-11.png)

![The macOS application menu bar showing the File menu.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-12.png)

The keyboard shortcut for saving a file is:

`Command + S`

![The TextEdit File menu showing the Save command and Command + S shortcut.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-13.png)

When saving a file for the first time, a dialog appears where you can enter its name and select its location.

The application usually adds the appropriate file extension automatically.

![The TextEdit Save dialog showing the filename and destination selection.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-14.png)

After saving the file, open Finder from the Dock to locate it.

![The Finder icon in the macOS Dock.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-15.png)

![A Finder window showing the saved demo.txt file.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-16.png)

### Creating Folders

To create a folder:

1. Open Finder.
2. Navigate to the desired location.
3. Right-click an empty area.
4. Select **New Folder**.
5. Enter the folder name.
6. Press Enter.

![Finder context menu showing the New Folder option.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-17.png)

![A newly created folder with its name selected for editing.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-18.png)

![The newly created folder renamed to freeCodeCamp.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-19.png)

### Moving Files and Folders

You can move items in Finder in several ways.

**Method 1: Drag and drop into Favorites**

If the destination folder appears in the Finder Favorites sidebar, drag the file or folder onto it.

![A file being dragged onto Documents in the Finder Favorites sidebar.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-20.png)

**Method 2: Drag and drop into a destination tab**

Open the destination folder as a tab and drag the item onto that tab.

**Method 3: Use keyboard shortcuts**

1. Select the file or folder.
2. Press `Command + C`.
3. Navigate to the destination folder.
4. Press `Command + Option + V`.

This moves the item to the new location rather than leaving a duplicate in the original folder.

### Deleting Files and Folders

To delete an item:

1. Right-click the file or folder.
2. Select **Move to Trash**.

![Finder context menu showing Move to Trash for a file.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-21.png)

![Finder context menu showing Move to Trash for a folder.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-22.png)

You can also drag an item onto the Trash icon in the Dock.

![The Trash icon in the macOS Dock.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-23.png)

Items in Trash can be restored using **Put Back**, deleted individually using **Delete Immediately**, or permanently removed by emptying Trash.

![Finder Trash window showing Delete Immediately and Empty Trash options.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-create-move-and-delete-files-and-folders-using-explorer-finder-24.png)

## 4.3 Keyboard Shortcuts Summary

| Action                  | Platform | Shortcut                                   |
| ----------------------- | -------- | ------------------------------------------ |
| Rename a file or folder | Windows  | `F2`                                       |
| Save a file             | macOS    | `Command + S`                              |
| Move a file or folder   | macOS    | `Command + C`, then `Command + Option + V` |

## 4.4 Copying vs. Moving vs. Deleting

These operations have different effects:

| Operation                 | Result                                          |
| ------------------------- | ----------------------------------------------- |
| Copy                      | Creates another copy while keeping the original |
| Move                      | Transfers the original item to another location |
| Delete                    | Moves the item to the Recycle Bin or Trash      |
| Empty Recycle Bin / Trash | Permanently removes the items stored there      |

**Important:** Moving an item to the Recycle Bin or Trash does not normally mean it has already been permanently deleted.

### Quiz Questions

**Question 1: Which of these actions permanently removes a file or folder from your computer?**

- Moving the file to a different folder. — Incorrect. Moving changes the item's location but does not permanently delete it.
- Renaming the file or folder. — Incorrect. Renaming changes the item's name, not its existence.
- **Emptying the Recycle Bin or Trash. — Correct.** Emptying these locations permanently removes the deleted items through the normal file-management process.
- Copying the file or folder to an external drive. — Incorrect. Copying creates another copy and does not delete the original.

**Question 2: What is the primary difference between copying and moving a file?**

- **Copying creates a duplicate of the file, while moving transfers the original file to a new location. — Correct.** Copying preserves the original and creates another copy; moving transfers the original.
- Moving creates a duplicate of the file in a new location, while copying transfers the original file. — Incorrect. This reverses the definitions of copying and moving.
- There is no difference between copying and moving a file. — Incorrect. They have different effects on the original file and its location.
- Copying deletes the original file, while moving creates a new file. — Incorrect. Copying does not delete the original, and moving does not simply create a duplicate.

**Question 3: Why are folders important for organizing your computer?**

- Folders make files more difficult to find. — Incorrect. Folders are intended to make file organization and retrieval easier.
- Folders are only necessary for storing large files. — Incorrect. Folders are useful for organizing files of any size and type.
- **Folders help you categorize and find files efficiently. — Correct.** They group related files and make a computer's file system easier to navigate.
- Folders slow down your computer if you have too many. — Incorrect. Folders are a normal part of file organization and do not inherently cause meaningful performance problems simply because many exist.

---

# 5. Searching for Files and Folders

**Original lesson:** [How Can You Search for Files and Folders on Your Computer?](https://www.freecodecamp.org/learn/responsive-web-design-v9/lecture-working-with-file-systems/how-to-search-for-files-and-folders-on-your-computer)

Searching is an essential file-management skill. Operating systems provide search tools that help users locate files and folders without manually browsing every directory.

## 5.1 Searching on Windows

Windows provides two common ways to search for files:

1. The Taskbar search.
2. The File Explorer search box.

### Taskbar Search

You can search from the Windows Taskbar by typing the name of a file, folder, or keyword.

Search results may include items from:

- Your local computer.
- OneDrive.
- Applications.
- Web results.

You can also select the **Documents** tab to focus on document results.

![Windows 11 Taskbar showing the Start button, search area, Task View, and application icons.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-search-for-files-and-folders-on-your-computer-1.png)

### File Explorer Search

Another option is the search box in File Explorer.

It appears near the top-right corner of the window.

For example, when you open the Documents folder, the search box may display **Search Documents**.

![Windows File Explorer showing the Search Documents box.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-search-for-files-and-folders-on-your-computer-2.png)

### Choosing the Search Scope

Windows provides different search scopes:

| Search Location   | Description                                                                            |
| ----------------- | -------------------------------------------------------------------------------------- |
| Home              | Quickly searches files from your PC and cloud locations.                               |
| A specific folder | Searches for files stored inside that folder.                                          |
| This PC           | Searches more broadly across the computer; it may be slower but is more comprehensive. |

Choose the search location based on how much of your computer you need to search.

## 5.2 Searching on macOS

macOS provides Spotlight and Finder for locating files.

### Spotlight

**Spotlight** is a built-in macOS search tool that helps users find files, folders, applications, and other information across their system.

You can open Spotlight by:

- Selecting the magnifying glass icon in the menu bar.
- Pressing `Command + Spacebar`.

![macOS menu bar showing the Spotlight magnifying glass icon.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-search-for-files-and-folders-on-your-computer-3.png)

### Enabling Spotlight in the Menu Bar

If the Spotlight icon is not visible, you can configure it through System Settings.

For macOS 13 Ventura through macOS 15 Sequoia:

1. Open System Settings.
2. Select **Control Center** in the sidebar.
3. Scroll to the **Menu Bar Only** section.
4. Configure the Spotlight option.

On macOS Tahoe 26 and later, the icon can be managed through the Menu Bar settings panel.

![macOS Control Center settings showing Spotlight configured for the menu bar.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-search-for-files-and-folders-on-your-computer-4.png)

### Searching with Spotlight

After opening Spotlight, type the name of the file or folder you want to find.

Results are grouped into categories such as:

- Suggestions.
- Folders.
- Presentations.
- Photos.
- Documents.
- Related searches.

![The Spotlight Search interface on macOS.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-search-for-files-and-folders-on-your-computer-5.png)

You can expand a category by selecting **Show More**.

![Spotlight search results showing categories and the Show More option.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-search-for-files-and-folders-on-your-computer-6.png)

### Finding Recently Opened Files with Finder

Finder also provides a **Recents** section.

To access it:

1. Open Finder from the Dock.
2. Select **Recents** in the sidebar.
3. Browse the files you have recently viewed.

![Finder icon in the macOS Dock.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-search-for-files-and-folders-on-your-computer-7.png)

![Finder sidebar showing the Recents option.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-to-search-for-files-and-folders-on-your-computer-8.png)

The Recents view is useful when you remember opening a file but cannot remember where you saved it.

### Quiz Questions

**Question 1: If you need to perform a quick search on your Windows PC and cloud files, you should start your search from:**

- **Home — Correct.** The Home location provides quick access to files from the PC and cloud locations.
- A specific folder — Incorrect. Searching a specific folder limits the search to that folder and is not the broad quick-search option described in the lesson.
- This PC — Incorrect. This provides a more in-depth search across the computer, but it may be slower.
- Desktop — Incorrect. Desktop is only one location on the computer and does not provide the same broad search scope.

**Question 2: What is the name of a powerful search tool built into macOS that helps you find files and folders in your entire system quickly?**

- Explorer — Incorrect. File Explorer is the Windows file management application.
- Control Center — Incorrect. Control Center provides access to system settings and controls; it is not the macOS search tool described in the lesson.
- Sidebar — Incorrect. A sidebar is a navigation area within an application, not a system-wide search tool.
- **Spotlight — Correct.** Spotlight is the built-in macOS search feature used to find files, folders, applications, and other information.

**Question 3: What is the name of the horizontal bar, typically located at the bottom of a Windows computer screen, where you can search for files and folders?**

- Sidebar — Incorrect. A sidebar is a navigation panel within an application.
- **Taskbar — Correct.** The Windows Taskbar is typically located along the bottom of the screen and includes access to search.
- Spotlight — Incorrect. Spotlight is a macOS search feature.
- Finder — Incorrect. Finder is the macOS file manager.

---

# 6. Common File Types in Web Applications

**Original lesson:** [What Are Some Common File Types You Will Work with in Web Applications?](https://www.freecodecamp.org/learn/responsive-web-design-v9/lecture-working-with-file-systems/what-are-some-common-file-types-you-will-work-with-in-web-applications)

Files are classified based on their content and structure. Their file types determine how applications open, interpret, and process them.

A file extension is the suffix at the end of a file name that commonly indicates its format.

For example:

```text
index.html
main.css
app.js
```

The extensions are `.html`, `.css`, and `.js`.

## 6.1 Web Development File Types

The three fundamental file types used in basic web development are HTML, CSS, and JavaScript.

| File Type  | Extension | Purpose                                                  |
| ---------- | --------- | -------------------------------------------------------- |
| HTML       | `.html`   | Defines the structure and content of a web page.         |
| CSS        | `.css`    | Defines the visual appearance and styling of a web page. |
| JavaScript | `.js`     | Adds functionality and interactivity to a web page.      |

### HTML

HTML files define the structure and content of a web application.

Example:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My Website</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
  </body>
</html>
```

### CSS

CSS files define how HTML elements look.

Example:

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}

h1 {
  color: #333;
}
```

### JavaScript

JavaScript files add behavior and interactivity.

Example:

```javascript
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button clicked!");
});
```

## 6.2 Image File Types

Images are important resources in web applications. Different formats offer different advantages.

| Format     | Full Name                        | Main Characteristics                                        | Common Uses                                |
| ---------- | -------------------------------- | ----------------------------------------------------------- | ------------------------------------------ |
| JPEG / JPG | Joint Photographic Experts Group | Lossy compression; efficient for photographs.               | Photographs and complex images.            |
| PNG        | Portable Network Graphics        | Lossless compression; supports transparency.                | Logos, icons, and images with sharp edges. |
| GIF        | Graphics Interchange Format      | Supports animation and transparency; limited color palette. | Simple animations and small graphics.      |
| SVG        | Scalable Vector Graphics         | Vector-based; scales without losing quality.                | Icons, logos, and illustrations.           |

### JPEG

JPEG is widely used for photographs and complex images.

Its compression is **lossy**, meaning some image data is discarded to reduce file size.

This makes JPEG useful when smaller image files are important and a small loss in visual quality is acceptable.

### PNG

PNG uses lossless compression, preserving image information.

It supports transparency and is useful for graphics that require sharp edges, such as logos and icons.

### GIF

GIF supports animation and transparency but has a limited color palette.

It is commonly used for simple animated images.

### SVG

SVG is a vector image format.

Unlike raster formats such as JPEG and PNG, SVG images are defined using vector-based shapes and paths. They can be scaled without losing visual quality.

## 6.3 Video and Audio File Types

| Format | Type                 | Characteristics                                                                             |
| ------ | -------------------- | ------------------------------------------------------------------------------------------- |
| MP3    | Audio                | Lossy compression; reduces audio file size.                                                 |
| WAV    | Audio container      | Commonly stores uncompressed audio to preserve original quality.                            |
| MP4    | Multimedia container | Commonly used for video and supports different audio/video codecs, subtitles, and metadata. |
| MOV    | Multimedia container | Developed by Apple and associated with QuickTime.                                           |
| WebM   | Video container      | Open-source format commonly used for web video.                                             |

### MP3

MP3 is an audio format that uses lossy compression.

Some audio data is discarded during compression to make the file smaller.

### WAV

WAV is an audio container format that commonly stores uncompressed audio.

It is often used when preserving audio quality is important, although it can also contain compressed audio.

### MP4

MP4 is one of the most common multimedia container formats.

It can contain video, audio, subtitles, and metadata, using different supported codecs.

### MOV

MOV is the QuickTime multimedia file format developed by Apple.

It is primarily associated with QuickTime Player.

### WebM

WebM is an open-source multimedia format designed for web use and commonly used for video content.

## 6.4 Font File Types

Font files allow web applications to use custom typography.

| Extension | Full Name              | Characteristics                                                 |
| --------- | ---------------------- | --------------------------------------------------------------- |
| `.ttf`    | TrueType Font          | Font format compatible with different operating systems.        |
| `.woff`   | Web Open Font Format   | Web-oriented font format with compression and metadata support. |
| `.woff2`  | Web Open Font Format 2 | Successor to WOFF with more efficient compression.              |

### TTF

TTF stands for TrueType Font.

It is a widely supported font format that works across different operating systems.

### WOFF

WOFF stands for Web Open Font Format.

It was specifically designed for web development and provides better compression than many traditional desktop font formats.

It can also store metadata, including licensing information.

### WOFF2

WOFF2 is the successor to WOFF.

It offers more efficient compression, helping reduce font file sizes and improve web performance.

## 6.5 Archive File Types

### ZIP

ZIP is a widely used archive format for grouping multiple files and folders into a single archive.

It supports lossless compression, meaning the original data can be recovered without losing information.

ZIP files are supported by many operating systems and software applications.

Example:

```text
project.zip
```

A ZIP archive can contain:

```text
project/
├── index.html
├── css/
│   └── main.css
├── js/
│   └── app.js
└── assets/
    └── logo.png
```

## 6.6 Documentation File Types

### README

A README file provides important information about a software project.

It commonly includes:

- Project description.
- Installation instructions.
- Usage instructions.
- Features.
- Dependencies.
- License information.
- Contribution guidelines.

README files are commonly written in Markdown.

### Markdown

Markdown is a lightweight markup language used to create structured documents.

Markdown files generally use one of these extensions:

- `.md`
- `.markdown`

Markdown supports:

- Headings.
- Subheadings.
- Paragraphs.
- Links.
- Images.
- Lists.
- Tables.
- Code blocks.

Example:

```markdown
# Project Name

A short description of the project.

## Installation

Install the required dependencies.

## Usage

Run the application.

## Features

- Feature one
- Feature two
- Feature three
```

### freeCodeCamp README Example

The following screenshot shows an example of a README file rendered on GitHub.

![Example of the freeCodeCamp GitHub README showing documentation, headings, and a table of contents.](https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-some-common-file-types-you-will-work-with-in-web-applications-1.png)

You can also explore the actual [freeCodeCamp GitHub README](https://github.com/freeCodeCamp/freeCodeCamp/blob/main/README.md).

### Quiz Questions

**Question 1: Which non-vector file format preserves image quality after compression, supports transparent backgrounds without a limited color palette, and is best suited for images with sharp edges?**

- JPEG — Incorrect. JPEG uses lossy compression and is generally better suited to photographs. It does not provide the same transparency support as PNG.
- **PNG — Correct.** PNG preserves image quality through lossless compression, supports transparency, and is suitable for graphics with sharp edges.
- GIF — Incorrect. GIF supports transparency and animation, but it has a limited color palette.
- SVG — Incorrect. SVG is a vector format, while the question specifically asks for a non-vector image format.

**Question 2: Which one of these options is an audio container format that commonly stores uncompressed audio?**

- MP3 — Incorrect. MP3 is known for lossy audio compression.
- **WAV — Correct.** WAV commonly stores uncompressed audio, although it can also contain compressed audio.
- SVG — Incorrect. SVG is a vector image format, not an audio format.
- MP4 — Incorrect. MP4 is a multimedia container commonly used for video and associated audio, not the audio container described in the question.

**Question 3: Which one of these options is a modern font format used for web development purposes?**

- TTF — Incorrect. TTF is a widely supported font format, but it is not the web-oriented format described in the question.
- **WOFF — Correct.** WOFF stands for Web Open Font Format and was specifically designed for web development.
- GIF — Incorrect. GIF is an image format that supports animation and transparency.
- ZIP — Incorrect. ZIP is an archive format used to package files and folders.

---

# 7. Key Takeaways

## File Management

- Windows uses File Explorer as its default file manager.
- macOS uses Finder as its default file manager.
- File managers help users browse, organize, search, move, copy, and delete files.
- Finder supports tags and Smart Folders.

## File Naming

- Use descriptive names that communicate a file's purpose.
- Prefer hyphens over spaces when following the convention described in this lesson.
- `index.html` is a common default homepage file name.
- Avoid unnecessary special characters.
- Follow project and team naming conventions.

## File and Folder Organization

- The project root is the top-level directory of a project.
- The `assets` directory commonly stores images, fonts, and other resources.
- CSS files are often grouped in a `css` or `stylesheets` directory.
- HTML files represent the pages of a website.
- `README.md` documents the project.

## File Operations

- Copying creates a duplicate.
- Moving transfers the original item.
- Deleting usually sends an item to the Recycle Bin or Trash.
- Emptying the Recycle Bin or Trash permanently removes its contents through the normal file-management process.

## Searching

- Windows provides Taskbar search and File Explorer search.
- Windows Home provides quick access to PC and cloud files.
- This PC provides a broader, potentially slower search.
- Spotlight is the built-in macOS search tool.
- Finder's Recents section helps locate recently opened files.

## Common File Types

| Extension        | File Type  | Purpose                                      |
| ---------------- | ---------- | -------------------------------------------- |
| `.html`          | HTML       | Web page structure and content               |
| `.css`           | CSS        | Web page styling                             |
| `.js`            | JavaScript | Web page functionality                       |
| `.jpg` / `.jpeg` | JPEG       | Compressed photographs                       |
| `.png`           | PNG        | Lossless images with transparency            |
| `.gif`           | GIF        | Simple animations and graphics               |
| `.svg`           | SVG        | Scalable vector graphics                     |
| `.mp3`           | MP3        | Compressed audio                             |
| `.wav`           | WAV        | Audio, commonly uncompressed                 |
| `.mp4`           | MP4        | Multimedia container commonly used for video |
| `.mov`           | MOV        | QuickTime multimedia container               |
| `.webm`          | WebM       | Web-oriented video container                 |
| `.ttf`           | TTF        | TrueType font                                |
| `.woff`          | WOFF       | Web Open Font Format                         |
| `.woff2`         | WOFF2      | More efficiently compressed web font         |
| `.zip`           | ZIP        | Archive containing files and folders         |
| `.md`            | Markdown   | Documentation                                |

---

**End of Working with File Systems.**
