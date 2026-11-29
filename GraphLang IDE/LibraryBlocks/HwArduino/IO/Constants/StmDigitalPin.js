// Generated Code for the GraphLang
// special thanks to Draw2D touch HTML5 lib
//
// http://www.draw2d.org
//
HwArduino.IO.Constants.StmDigitalPin = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.IO.Constants.StmDigitalPin",


    docString: "<b>StmDigitalPin</b> - STM32 pin name selector (PA0, PB1, PC13...) for STM32 Arduino core boards (Blue Pill, Nucleo).",

    init:function(attr, setter, getter)
    {
        this._super(attr, setter, getter);

        this.userData.optionEditorValues = [
            {value: "LED_BUILTIN", name: ""},

            {value: "PA0", name: ""},
            {value: "PA1", name: ""},
            {value: "PA2", name: ""},
            {value: "PA3", name: ""},
            {value: "PA4", name: ""},
            {value: "PA5", name: ""},
            {value: "PA6", name: ""},
            {value: "PA7", name: ""},
            {value: "PA8", name: ""},
            {value: "PA9", name: ""},
            {value: "PA10", name: ""},
            {value: "PA11", name: ""},
            {value: "PA12", name: ""},
            {value: "PA13", name: ""},
            {value: "PA14", name: ""},
            {value: "PA15", name: ""},

            {value: "PB0", name: ""},
            {value: "PB0", name: ""},
            {value: "PB1", name: ""},
            {value: "PB2", name: ""},
            {value: "PB3", name: ""},
            {value: "PB4", name: ""},
            {value: "PB5", name: ""},
            {value: "PB6", name: ""},
            {value: "PB7", name: ""},
            {value: "PB8", name: ""},
            {value: "PB9", name: ""},
            {value: "PB10", name: ""},
            {value: "PB11", name: ""},
            {value: "PB12", name: ""},
            {value: "PB13", name: ""},
            {value: "PB14", name: ""},
            {value: "PB15", name: ""},

            {value: "PC0", name: ""},
            {value: "PC0", name: ""},
            {value: "PC1", name: ""},
            {value: "PC2", name: ""},
            {value: "PC3", name: ""},
            {value: "PC4", name: ""},
            {value: "PC5", name: ""},
            {value: "PC6", name: ""},
            {value: "PC7", name: ""},
            {value: "PC8", name: ""},
            {value: "PC9", name: ""},
            {value: "PC10", name: ""},
            {value: "PC11", name: ""},
            {value: "PC12", name: ""},
            {value: "PC13", name: ""},
            {value: "PC14", name: ""},
            {value: "PC15", name: ""},

            {value: "PD0", name: ""},
            {value: "PD1", name: ""},
            {value: "PD2", name: ""},
            {value: "PD3", name: ""},
            {value: "PD4", name: ""},
            {value: "PD5", name: ""},
            {value: "PD6", name: ""},
            {value: "PD7", name: ""},
            {value: "PD8", name: ""},
            {value: "PD9", name: ""},
            {value: "PD10", name: ""},
            {value: "PD11", name: ""},
            {value: "PD12", name: ""},
            {value: "PD13", name: ""},
            {value: "PD14", name: ""},
            {value: "PD15", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },
});