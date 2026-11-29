/**
 *  @author LuboJ
 *  @description GPIO pin mode for HwRaspiZero.IO.Gpio.mode: GPIO_INPUT (0), GPIO_OUTPUT (1), GPIO_INPUT_PULLUP (2), GPIO_INPUT_PULLDOWN (3).
 *  Output is selected constant name written into C++ / python code, constants are defined by GPIO helper code
 *  (same helper as Gpio.mode/write/read, translator adds it only once). Select value by double click.
 */
HwRaspiZero.IO.Constants.GpioMode = GraphLang.Shapes.Basic.SelectOptionDefinedValues.extend({

    NAME: "HwRaspiZero.IO.Constants.GpioMode",

    docString: "<b>GpioMode</b> - HwRaspiZero.IO.Constants.GpioMode<br/>Constant selector for Gpio.mode().<ul><li>GPIO_INPUT (0) - floating input</li><li>GPIO_OUTPUT (1) - push-pull output</li><li>GPIO_INPUT_PULLUP (2) - input with internal pull-up, button to GND reads false when pressed</li><li>GPIO_INPUT_PULLDOWN (3) - input with internal pull-down</li></ul>Double click to select value.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    init:function(attr, setter, getter)
    {
        this._super($.extend({text: "GPIO_OUTPUT"}, attr), setter, getter);

        this.userData.optionEditorValues = [
            {value: "GPIO_OUTPUT", name: ""},
            {value: "GPIO_INPUT", name: ""},
            {value: "GPIO_INPUT_PULLUP", name: ""},
            {value: "GPIO_INPUT_PULLDOWN", name: ""},
        ];
    },

    /**
     * @description C++ includes of GPIO helper (same list as HwRaspiZero.IO.Gpio.* nodes).
     * @returns {Array<string>}
     */
    translateToCppCodeImport: function(){
        return HwRaspiZero.IO.Gpio.mode.prototype.raspiCppImports;
    },

    /**
     * @description GPIO helper code which defines GPIO_* constants, it's added only once together with Gpio nodes helper.
     * @returns {string}
     */
    translateToCppCodeTypeDefinition: function(){
        return HwRaspiZero.IO.Gpio.mode.prototype.raspiCppHelper;
    },

    translateToPythonCodeImport: function(){
        return HwRaspiZero.IO.Gpio.mode.prototype.raspiPythonImports;
    },

    translateToPythonCodeTypeDefinition: function(){
        return HwRaspiZero.IO.Gpio.mode.prototype.raspiPythonHelper;
    },

    /**
     * @description Python translation, every output wire gets selected constant.
     * @returns {string} python code (not indented)
     */
    translateToPythonCode: function(){
        let pythonCode = "";
        let figureObj = this;
        this.getOutputPort("out1").getConnections().each(function(wireIndex, wireObj){
            pythonCode += wireObj.getVariableName() + " = " + figureObj.getText() + "\n";
        });
        return pythonCode;
    },

});
