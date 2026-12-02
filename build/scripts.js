// gulp-eslint is unmaintained (stuck on ESLint 6); gulp-eslint-new is its
// maintained fork. It picks up eslint.config.js (flat config) automatically.
const eslint = require('gulp-eslint-new');
const uglify = require('gulp-uglify');

const jsPath = '_scripts/*.js';
const destPath = '_site/js';

module.exports = gulp => {
  gulp.task('scripts', () => {
    return (
      gulp
        .src(jsPath)
        .pipe(eslint())
        .pipe(eslint.format())
        // .pipe(uglify())
        .pipe(gulp.dest(destPath))
        .pipe(gulp.dest('js'))
    );
  });
};
