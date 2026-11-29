/**
 *  @author LuboJ
 *  @description Number format for HwArduino.Serial.print: DEC, HEX, OCT, BIN (for float numbers connect number of decimal places instead).
 *  Output is selected Arduino constant written as literal into C++ code (Arduino only, select value by double click).
 */
HwArduino.Serial.Constants.PrintFormat = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.Serial.Constants.PrintFormat",


    docString: "<b>PrintFormat</b> - number format for Serial.print(): DEC (decimal), HEX, OCT, BIN.<br/>Double click to select value. <i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    init:function(attr, setter, getter)
    {
        this._super($.extend({text: "DEC"}, attr), setter, getter);

        this.userData.optionEditorValues = [
            {value: "DEC", name: ""},
            {value: "HEX", name: ""},
            {value: "OCT", name: ""},
            {value: "BIN", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

});
