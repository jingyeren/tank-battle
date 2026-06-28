/**
 * Keyboard input handling
 */
const Input = {
    keys: {},

    init() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
    },

    isDown(code) {
        return !!this.keys[code];
    },

    wasPressed(code) {
        if (this.keys[code] === true) {
            this.keys[code] = 'consumed';
            return true;
        }
        return false;
    }
};
