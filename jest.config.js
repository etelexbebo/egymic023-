/**
 * تكوين Jest للاختبارات
 * تم التطوير بواسطة rb_do
 */

module.exports = {
  // المسار الجذري للمشروع
  rootDir: '.',
  
  // نمط الملفات التي سيتم اختبارها
  testMatch: ['**/tests/**/*.test.js'],
  
  // البيئة التي سيتم تشغيل الاختبارات فيها
  testEnvironment: 'node',
  
  // تغطية الكود
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/index.js',
    '!**/node_modules/**',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov'],
  
  // الوقت المستقطع للاختبارات
  testTimeout: 10000,
  
  // تجاهل بعض المجلدات
  modulePathIgnorePatterns: ['node_modules', 'coverage'],
  
  // إعداد الاختبارات
  setupFilesAfterEnv: ['./tests/setup.js'],
  
  // تحويل الملفات
  transform: {},
  
  // تجاهل التحويل لبعض المجلدات
  transformIgnorePatterns: ['/node_modules/'],
  
  // عرض الأخطاء بشكل مفصل
  verbose: true,
};