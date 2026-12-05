import js from "@eslint/js";
import globals from "globals";
import Inventory from "../src/inventory";

export default [
    {
        ignores: [
            "node_module/**",
            "coverage/**",
            "dist/**"
        ]
    },
    js.configs.recommended,

    {
        files: [
            "src/**/*.js",
            "scripts/**/*.js"
        ],

        languageOptions: {
            sourceType: "commonjs",
            globals: globals.node
        }
    },

    {
        files: ["tests/**/*.js"],

        languageOptions: {
             sourceType: "commonjs",
                globals: {
                    ...globals.node,
                    ...globals.jest
                }
            }
    },

    {
        files: ["public/**/*.js"],

        languageOptions: {
             sourceType: "script",
                globals: {
                    ...globals.browser,
                    Inventory: "readonly"
                }
            }
    },
];