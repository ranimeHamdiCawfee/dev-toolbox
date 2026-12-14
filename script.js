///theme toggle
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    themeToggle.textContent = theme === "dark" ? "☀ Light mode" : "☾ Dark mode";
}

applyTheme(localStorage.getItem("theme") || "dark");

themeToggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    applyTheme(current === "dark" ? "light" : "dark");
});
const nav = document.querySelector("nav");

nav.addEventListener("click", (event) => {
    if (event.target.tagName !== "BUTTON") return;
    nav.querySelectorAll("button").forEach((btn) => btn.classList.remove("active"));
    event.target.classList.add("active");
    const targetId = event.target.dataset.target;

    document.querySelectorAll(".tool-section").forEach((section) => {
        section.classList.add("hidden");
    });

    document.getElementById(targetId).classList.remove("hidden");
});
///json tool
const jsonInput = document.getElementById("json-input");
const jsonOutput = document.getElementById("json-output");
document.getElementById("json-validate").addEventListener("click", () => {
    try {
        const obj = JSON.parse(jsonInput.value);
        jsonOutput.textContent = "Valid JSON";
    } catch (error) {
        jsonOutput.textContent = "Invalid JSON: " + error.message;
    }
});
document.getElementById("json-format").addEventListener("click", () => {
    try {
        const obj = JSON.parse(jsonInput.value);
        jsonOutput.textContent = JSON.stringify(obj, null, 2);
    } catch (error) {
        jsonOutput.textContent = "Invalid JSON: " + error.message;
    }
});
document.getElementById("json-minify").addEventListener("click", () => {
    try {
        const obj = JSON.parse(jsonInput.value);
        jsonOutput.textContent = JSON.stringify(obj);
    } catch (error) {
        jsonOutput.textContent = "Invalid JSON: " + error.message;
    }
});
///base64 tool
const base64Input = document.getElementById("base64-input");
const base64Output = document.getElementById("base64-output");

function encodeBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    bytes.forEach((b) => {
        binary += String.fromCharCode(b);
    });
    return btoa(binary);
}

function decodeBase64(b64) {
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
}

document.getElementById("base64-encode").addEventListener("click", () => {
    try {
        base64Output.textContent = encodeBase64(base64Input.value);
    } catch (error) {
        base64Output.textContent = "Could not encode: " + error.message;
    }
});

document.getElementById("base64-decode").addEventListener("click", () => {
    try {
        base64Output.textContent = decodeBase64(base64Input.value);
    } catch (error) {
        base64Output.textContent = "Invalid Base64: " + error.message;
    }
});
///color tool
const colorInput = document.getElementById("color-input");

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
}

function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h *= 60;
    }

    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function updateColor() {
    const hex = colorInput.value;
    const { r, g, b } = hexToRgb(hex);
    const { h, s, l } = rgbToHsl(r, g, b);
    document.getElementById("color-hex").textContent = hex.toUpperCase();
    document.getElementById("color-rgb").textContent = `rgb(${r}, ${g}, ${b})`;
    document.getElementById("color-hsl").textContent = `hsl(${h}, ${s}%, ${l}%)`;
}

colorInput.addEventListener("input", updateColor);
updateColor();

// one listener handles every Copy button (event delegation, like your tabs)
document.addEventListener("click", async (event) => {
    const btn = event.target.closest(".copy-btn");
    if (!btn) return;
    const text = document.getElementById(btn.dataset.copy).textContent;
    try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied!";
    } catch (error) {
        btn.textContent = "Failed";
    }
    setTimeout(() => {
        btn.textContent = "Copy";
    }, 1200);
});
///regex tool
const regexPatternInput = document.getElementById("regex-pattern");
const regexFlagsInput = document.getElementById("regex-flags");
const regexTestStringInput = document.getElementById("regex-text");
const regexOutput = document.getElementById("regex-output");

document.getElementById("regex-test").addEventListener("click", () => {
    try {
        const regex = new RegExp(regexPatternInput.value, regexFlagsInput.value);
        const result = regex.test(regexTestStringInput.value);
        regexOutput.textContent = result ? "Match found" : "No match";
    } catch (error) {
        regexOutput.textContent = "Invalid Regex: " + error.message;
    }
});

document.getElementById("regex-extract").addEventListener("click", () => {
    try {
        const regex = new RegExp(regexPatternInput.value, "g");
        const matches = regexTestStringInput.value.match(regex);
        regexOutput.textContent = matches ? matches.join(", ") : "No matches found";
    } catch (error) {
        regexOutput.textContent = "Invalid Regex: " + error.message;
    }
});

document.getElementById("regex-replace").addEventListener("click", () => {
    try {
        const replacement = document.getElementById("regex-replacement").value;
        const regex = new RegExp(regexPatternInput.value, "g");
        regexOutput.textContent = regexTestStringInput.value.replace(regex, replacement);
    } catch (error) {
        regexOutput.textContent = "Invalid Regex: " + error.message;
    }
});
