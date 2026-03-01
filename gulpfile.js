const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));

function styles() {
    return gulp.src('./src/styles/main.scss')
        .pipe(sass({ outputStyle: 'compressed' }))
        .pipe(gulp.dest('./dist/css'));
}

function fonts() {
    return gulp.src('./src/fonts/**/*')
        .pipe(gulp.dest('./dist/fonts'));
}

function scripts() {
    return gulp.src('./src/scripts/**/*.js')
        .pipe(gulp.dest('./dist/js'));
}

exports.default = gulp.parallel(styles, fonts, scripts);

exports.watch = function () {
    gulp.watch('./src/styles/**/*.scss', styles);
}