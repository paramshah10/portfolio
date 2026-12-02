const browserSync = require('browser-sync').create();
const cp = require('child_process');

// Run Jekyll through Bundler instead of relying on a `jekyll` binstub on PATH.
// Netlify installs gems with the Bundler version in Gemfile.lock, and
// Bundler 4 dropped the `--binstubs` install option Netlify used to put
// `jekyll` on PATH, so a bare `jekyll` fails there with `spawn jekyll ENOENT`.
const bundle = process.platform === 'win32' ? 'bundle.bat' : 'bundle';
const jekyll = (args, done) =>
  cp
    .spawn(bundle, ['exec', 'jekyll', ...args], { stdio: 'inherit' })
    .on('error', done)
    .on('close', (code) =>
      done(code ? new Error(`jekyll exited with ${code}`) : undefined)
    );

const scssPath = '_scss/**/*.scss';
const jsPath = '_scripts/*.js';
const templatePath = [
  '*.html',
  '+(_includes|_layouts)/*.html',
  '*.yml',
  '_data/*.yml',
  '_posts/*',
];

module.exports = (gulp) => {
  const reloadBrowser = (done) => {
    browserSync.reload();
    done();
  };
  // run `jekyll build`
  gulp.task('jekyll-build', (done) => jekyll(['build'], done));

  // run `jekyll build` with _config_dev.yml
  gulp.task('jekyll-dev', (done) =>
    jekyll(['build', '--config', '_config.yml,_config_dev.yml'], done)
  );

  // Rebuild Jekyll then reload the page
  gulp.task('jekyll-rebuild', gulp.series(['jekyll-dev', reloadBrowser]));

  gulp.task(
    'serve',
    gulp.series('jekyll-dev', () => {
      browserSync.init({
        server: {
          baseDir: '_site',
        },
        // Bind to loopback only so the dev server isn't reachable from the
        // network; reach it from another machine with an SSH or IDE port forward.
        listen: 'localhost',
        // The browser-sync control panel (port 3001) isn't needed.
        ui: false,
      });

      gulp.watch(scssPath, gulp.series(['sass', reloadBrowser]));
      gulp.watch(jsPath, gulp.series(['scripts', reloadBrowser]));
      gulp.watch(templatePath, gulp.task('jekyll-rebuild'));
    })
  );
};
