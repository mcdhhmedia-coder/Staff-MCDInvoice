
document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    document.querySelectorAll(
        'input[type="text"], input[type="email"], input:not([type])'
    ).forEach(input => {

        let lastValidValue = input.value;

        input.addEventListener("input", () => {

            const style = window.getComputedStyle(input);

            ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

            const availableWidth =
                input.clientWidth
                - parseFloat(style.paddingLeft)
                - parseFloat(style.paddingRight)
                - 2;

            const textWidth = ctx.measureText(input.value).width;

            if (textWidth > availableWidth) {
                input.value = lastValidValue;
            } else {
                lastValidValue = input.value;
            }

        });

    });

});
