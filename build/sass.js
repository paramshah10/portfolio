// gulp-sass 5+ no longer bundles a compiler; pass in Dart Sass explicitly.
const sass = require('gulp-sass')(require('sass'));
// gulp-autoprefixer 9+ is ESM-only. Node >=20.19 can require() it, which
// returns the module namespace, so the plugin is on `.default`.
const prefix = require('gulp-autoprefixer').default;
const cleanCSS = require('gulp-clean-css');

const scssPath = '_scss/*.scss';
const destPath = '_site/css';

module.exports = gulp => {
  gulp.task('sass', () => {
    return gulp
      .src(scssPath)
      .pipe(
        // gulp-sass 6 uses the modern Sass API: `includePaths` became
        // `loadPaths` and `outputStyle` became `style`.
        sass({
          loadPaths: ['scss'],
          style: 'expanded',
        })
      )
      .pipe(
        prefix({
          overrideBrowserslist: ['last 2 versions'],
          cascade: false,
        })
      )
      .pipe(cleanCSS({ compatibility: 'ie8' }))
      .pipe(gulp.dest(destPath))
      .pipe(gulp.dest('css'));
  });
};
