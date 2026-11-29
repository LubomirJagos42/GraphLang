/**
 *  @author LuboJ
 *  @description Digital pin level HIGH or LOW for HwArduino.IO.Digital.digitalWrite, HwArduino.IO.Advanced.pulseIn.
 *  Output is selected Arduino constant written as literal into C++ code (Arduino only, select value by double click).
 */
HwArduino.IO.Constants.PinState = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.IO.Constants.PinState",


    docString: "<b>PinState</b> - constant HIGH or LOW for digitalWrite() and pulseIn().<br/>Double click to select value. <i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    init:function(attr, setter, getter)
    {
        this._super($.extend({text: "HIGH"}, attr), setter, getter);

        this.userData.optionEditorValues = [
            {value: "HIGH", name: ""},
            {value: "LOW", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

});
