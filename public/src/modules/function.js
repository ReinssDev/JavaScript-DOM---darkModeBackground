import { configElement } from "./element.js";
export const darkmode = () => {
    const limitDark = 5;
    let countDark = 0;
    let countRemainingDark;
    configElement.mode.addEventListener('click', () => {
        if(countRemainingDark == 1) {
            configElement.infoButton.textContent = 'Kesempatan dark mode telah habis!!!';
            return;
        }
        countDark += 1;
        countRemainingDark = limitDark - countDark;
        // Render info
        configElement.infoButton.textContent = `Kesempatan untuk ke dark mode tersisa : ${countRemainingDark}x dan ditekan sebanyak ${countDark}x`;
        document.body.classList.toggle('dark');
    });
}