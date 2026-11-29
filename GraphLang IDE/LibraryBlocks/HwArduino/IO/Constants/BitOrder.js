/**
 *  @author LuboJ
 *  @description Bit order for HwArduino.IO.Advanced.shiftOut and shiftIn: MSBFIRST or LSBFIRST.
 *  Output is selected Arduino constant written as literal into C++ code (Arduino only, select value by double click).
 */
HwArduino.IO.Constants.BitOrder = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.IO.Constants.BitOrder",


    docString: "<b>BitOrder</b> - MSBFIRST (most significant bit first) or LSBFIRST for shiftOut() and shiftIn().<br/>Double click to select value. <i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    init:function(attr, setter, getter)
    {
        this._super($.extend({text: "MSBFIRST"}, attr), setter, getter);

        this.userData.optionEditorValues = [
            {value: "MSBFIRST", name: ""},
            {value: "LSBFIRST", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

});
