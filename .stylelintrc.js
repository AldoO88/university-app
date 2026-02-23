module.exports = {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-tailwindcss'   // incluye las reglas de Tailwind
  ],
  rules: {
    // si no quieres usar el config anterior, al menos ignora @apply
    'at-rule-no-unknown': [true, {
      ignoreAtRules: [
        'apply',
        'tailwind',
        'screen',
        'variants',
        'responsive',
        'layer'
      ]
    }]
  }
};