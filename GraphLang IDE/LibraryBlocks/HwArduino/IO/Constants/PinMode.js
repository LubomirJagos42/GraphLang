/**
 *  @author LuboJ
 *  @description Pin mode for HwArduino.IO.Digital.pinMode: INPUT, OUTPUT, INPUT_PULLUP (INPUT_PULLDOWN only on some 32 bit boards).
 *  Output is selected Arduino constant written as literal into C++ code (Arduino only, select value by double click).
 */
HwArduino.IO.Constants.PinMode = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.IO.Constants.PinMode",


    docString: "<b>PinMode</b> - constant selector for pinMode().<br/>INPUT (high impedance), OUTPUT, INPUT_PULLUP (internal pull-up, button to GND reads LOW when pressed), INPUT_PULLDOWN (some 32 bit boards).<br/>Double click to select value. <i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    init:function(attr, setter, getter)
    {
        this._super($.extend({text: "OUTPUT"}, attr), setter, getter);

        this.userData.optionEditorValues = [
            {value: "OUTPUT", name: ""},
            {value: "INPUT", name: ""},
            {value: "INPUT_PULLUP", name: ""},
            {value: "INPUT_PULLDOWN", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

});
