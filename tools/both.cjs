/* On a phone the app shows either the game or one of its tools (src/ui/tab-bar.js). Tests that look at both at once show them below each other: await both(page) after goto.
   The bar itself is checked by test-app.cjs, each screen as it really is by test-ui.cjs */
module.exports = p => p.addStyleTag({ content: '@media(max-width:980px){body #side,body.tool #left{display:block!important}body.tool #score{display:grid!important}}' });
