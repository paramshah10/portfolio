const gulp = require('gulp');
const sass = require('./build/sass');
const scripts = require('./build/scripts');
const sync = require('./build/browsersync');

[sass, scripts, sync].forEach(task => {
  task(gulp);
});

gulp.task('build', gulp.series(['sass', 'scripts', 'jekyll-build']));
