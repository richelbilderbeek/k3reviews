// Let the 'Edit this page' button of a song page edit the real review.
//
// The song pages are copies of the reviews in inst/extdata,
// made by scripts/copy_songs_to_docs when the website is built.
// Zensical points the button to docs/songs, which is not in the repository,
// so here the button is pointed to inst/extdata instead.
//
// The site uses instant navigation, so this runs after every page load.

function fix_song_edit_links() {
  var edit_links = document.querySelectorAll('a[href*="/docs/songs/"]');
  edit_links.forEach(function (edit_link) {
    edit_link.href = edit_link.href.replace("/docs/songs/", "/inst/extdata/");
  });
}

document$.subscribe(fix_song_edit_links);
