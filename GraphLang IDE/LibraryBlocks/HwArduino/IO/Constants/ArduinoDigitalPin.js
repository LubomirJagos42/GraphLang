/**
 *  @author LuboJ
 *  @description Digital pin selector: LED_BUILTIN, pin numbers 0..19 (work on every board) and D0..D19 names
 *  (defined only by some cores like Nano Every, ESP, STM32, not by AVR Uno/Nano core).
 */
HwArduino.IO.Constants.ArduinoDigitalPin = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.IO.Constants.ArduinoDigitalPin",


    docString: "<b>ArduinoDigitalPin</b> - digital pin selector: LED_BUILTIN (on board LED, pin 13 on Uno/Nano), pin numbers 0..19 (every board), D0..D19 (only cores which define them: Nano Every, ESP, STM32).<br/>Pins 0 and 1 are used by Serial. <i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    init:function(attr, setter, getter)
    {
        this._super(attr, setter, getter);

        this.userData.optionEditorValues = [
            {value: "LED_BUILTIN", name: ""},
            {value: "0", name: ""},
            {value: "1", name: ""},
            {value: "2", name: ""},
            {value: "3", name: ""},
            {value: "4", name: ""},
            {value: "5", name: ""},
            {value: "6", name: ""},
            {value: "7", name: ""},
            {value: "8", name: ""},
            {value: "9", name: ""},
            {value: "10", name: ""},
            {value: "11", name: ""},
            {value: "12", name: ""},
            {value: "13", name: ""},
            {value: "14", name: ""},
            {value: "15", name: ""},
            {value: "16", name: ""},
            {value: "17", name: ""},
            {value: "18", name: ""},
            {value: "19", name: ""},
            {value: "D0", name: ""},
            {value: "D1", name: ""},
            {value: "D2", name: ""},
            {value: "D3", name: ""},
            {value: "D4", name: ""},
            {value: "D5", name: ""},
            {value: "D6", name: ""},
            {value: "D7", name: ""},
            {value: "D8", name: ""},
            {value: "D9", name: ""},
            {value: "D10", name: ""},
            {value: "D11", name: ""},
            {value: "D12", name: ""},
            {value: "D13", name: ""},
            {value: "D14", name: ""},
            {value: "D15", name: ""},
            {value: "D16", name: ""},
            {value: "D17", name: ""},
            {value: "D18", name: ""},
            {value: "D19", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

});