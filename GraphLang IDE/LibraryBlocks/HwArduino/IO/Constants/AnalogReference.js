/**
 *  @author LuboJ
 *  @description Analog reference for HwArduino.IO.Analog.analogReference, values are board specific (AVR: DEFAULT, INTERNAL, INTERNAL1V1, INTERNAL2V56, EXTERNAL).
 *  Output is selected Arduino constant written as literal into C++ code (Arduino only, select value by double click).
 */
HwArduino.IO.Constants.AnalogReference = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.IO.Constants.AnalogReference",


    docString: "<b>AnalogReference</b> - reference voltage for analogReference(). AVR (Uno, Nano): DEFAULT (5V/3.3V), INTERNAL (1.1V), INTERNAL1V1/INTERNAL2V56 (Mega), EXTERNAL (AREF pin). SAMD/STM32: AR_DEFAULT, AR_INTERNAL, AR_EXTERNAL.<br/>Value must exist on selected board. <i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    init:function(attr, setter, getter)
    {
        this._super($.extend({text: "DEFAULT"}, attr), setter, getter);

        this.userData.optionEditorValues = [
            {value: "DEFAULT", name: ""},
            {value: "INTERNAL", name: ""},
            {value: "INTERNAL1V1", name: ""},
            {value: "INTERNAL2V56", name: ""},
            {value: "EXTERNAL", name: ""},
            {value: "AR_DEFAULT", name: ""},
            {value: "AR_INTERNAL", name: ""},
            {value: "AR_EXTERNAL", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

});
