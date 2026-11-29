/**
 *  @author LuboJ
 *  @description Interrupt trigger mode for HwArduino.Interrupts.attachInterrupt: LOW, CHANGE, RISING, FALLING (HIGH only on some boards).
 *  Output is selected Arduino constant written as literal into C++ code (Arduino only, select value by double click).
 */
HwArduino.IO.Constants.InterruptMode = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.IO.Constants.InterruptMode",


    docString: "<b>InterruptMode</b> - trigger of attachInterrupt(): CHANGE (any edge), RISING (LOW to HIGH), FALLING (HIGH to LOW), LOW (while low), HIGH (some boards).<br/>Double click to select value. <i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    init:function(attr, setter, getter)
    {
        this._super($.extend({text: "CHANGE"}, attr), setter, getter);

        this.userData.optionEditorValues = [
            {value: "CHANGE", name: ""},
            {value: "RISING", name: ""},
            {value: "FALLING", name: ""},
            {value: "LOW", name: ""},
            {value: "HIGH", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

});
