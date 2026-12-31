# sediggsgalligan.github.io

## Adding a project

1. Add a file to `_projects/` with `image` and `image_active` set to two transparent thumbnails
   (resting and hover) of the same size, in `assets/images/project_thumbnails/`.
2. Generate the cropped card images and their sticker-edge silhouettes, then commit the results:

   ```sh
   pip install pillow numpy scipy
   python _scripts/make_project_cards.py
   ```

Run the script again after changing a thumbnail. A project without generated images still appears on
the projects page, just without the sticker edge.
