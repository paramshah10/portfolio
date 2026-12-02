const { finished } = require('node:stream/promises');

const imgPath = 'img/**/*.+(png|jpg|gif|svg)';
const destPath = '_site/img';

module.exports = gulp => {
  gulp.task('images', async () => {
    // gulp-imagemin 8+ is ESM-only and uses top-level await, so it can't be
    // require()d; load it with a dynamic import instead.
    const { default: imagemin } = await import('gulp-imagemin');
    await finished(
      gulp
        // gulp 5 reads files as UTF-8 by default, which corrupts binary
        // images; `encoding: false` keeps the raw bytes.
        .src(imgPath, { encoding: false })
        .pipe(imagemin())
        .pipe(gulp.dest(destPath))
    );
  });
};
