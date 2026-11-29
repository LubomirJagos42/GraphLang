// Generated Code for the GraphLang
// special thanks to Draw2D touch HTML5 lib
//
// http://www.draw2d.org
//
HwArduino.IO.Constants.ArduinoAnalogPin = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwArduino.IO.Constants.ArduinoAnalogPin",


    docString: "<b>ArduinoAnalogPin</b> - analog input selector A0..A8 for analogRead() (Uno: A0..A5, Nano: A0..A7). Analog pins can be also used as digital pins. <i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    init:function(attr, setter, getter)
    {
        this._super(attr, setter, getter);

        this.userData.optionEditorValues = [
            {value: "A0", name: ""},
            {value: "A1", name: ""},
            {value: "A2", name: ""},
            {value: "A3", name: ""},
            {value: "A4", name: ""},
            {value: "A5", name: ""},
            {value: "A6", name: ""},
            {value: "A7", name: ""},
            {value: "A8", name: ""},
        ];
    },

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

});