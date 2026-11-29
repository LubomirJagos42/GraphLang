/**
 *  @author LuboJ
 *  @description This is common parent for arduino nodes.
 *  It adds #include <Arduino.h> and template based translation used by HwArduino IO, Interrupts, Time, Math, Random,
 *  Bits and Serial nodes. Node defines:
 *      arduinoInputs           - input port names used in templates as {portName}
 *      arduinoOptionalInputs   - input ports which can stay unconnected (template requiring them is skipped)
 *      arduinoOutput           - output port name or null, result is evaluated once into first wire, other wires get copy
 *      arduinoErrorPorts       - [errorIn, errorOut] names, python copies errorIn into errorOut, C++ uses them only for execution order
 *      arduinoCppTemplates     - list of {code, requires, noOut}, first template whose required optional inputs are connected is used,
 *                                code is expression (assigned to output wire) or statement when it contains {out},
 *                                noOut is used when output is not connected, {id} is node id usable in global names
 *      arduinoPythonTemplates  - same for python, null means node is Arduino only (python gets comment and outputs = 0)
 */
HwArduino.CommonParent = GraphLang.UserDefinedNode.extend({
    NAME: "HwArduino.CommonParent",

    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: [],
    arduinoCppTemplates: [],
    arduinoPythonTemplates: null,

    translateToCppCodeImport: function(){
        return ["#include <Arduino.h>"];
    },

    /**
     * @description Returns wire variable name connected to input port or null when port does not exist or it's not connected.
     *  When wire comes (also through loop tunnels) from Arduino constant selector (HwArduino.*.Constants.*, ie. OUTPUT, HIGH, RISING)
     *  constant itself is returned, some cores (STM32, UNO R4, mbed) use enums for these parameters and int wire is not accepted.
     * @param {string} portName - input port name
     * @returns {string|null}
     */
    arduinoInputWireName: function(portName){
        let port = this.getInputPort(portName);
        if (!port || port.getConnections().getSize() === 0) return null;
        let wire = port.getConnections().first();

        let sourceNode = wire.getSource().getParent();
        for (let hop = 0; hop < 10 && sourceNode && sourceNode.NAME && sourceNode.NAME.indexOf("Tunnel") > -1; hop++){
            let tunnelInput = sourceNode.getInputPorts().getSize() > 0 ? sourceNode.getInputPorts().first() : null;
            sourceNode = (tunnelInput && tunnelInput.getConnections().getSize() > 0) ? tunnelInput.getConnections().first().getSource().getParent() : null;
        }
        if (sourceNode && sourceNode.NAME && sourceNode.NAME.startsWith("HwArduino.") && sourceNode.NAME.indexOf(".Constants.") > -1 &&
            sourceNode instanceof GraphLang.Shapes.Basic.SelectOptionDefinedValues && sourceNode.getText().length > 0){
            return sourceNode.getText();
        }

        return wire.getVariableName();
    },

    /**
     * @description Returns variable names of all wires connected to output port.
     * @param {string} portName - output port name
     * @returns {Array<string>}
     */
    arduinoOutputWireNames: function(portName){
        let wireNames = [];
        let port = portName ? this.getOutputPort(portName) : null;
        if (port) port.getConnections().each(function(wireIndex, wireObj){
            wireNames.push(wireObj.getVariableName());
        });
        return wireNames;
    },

    /**
     * @description Replaces {name} in template by value from names, {id} is replaced by node id with _ instead of -.
     * @param {string} template - code template
     * @param {Object} names - placeholder values
     * @returns {string}
     */
    arduinoFillTemplate: function(template, names){
        let allNames = $.extend({id: this.getId().replaceAll('-', '_')}, names);
        return template.replace(/\{(\w+)\}/g, function(match, key){
            return (allNames[key] !== undefined && allNames[key] !== null) ? allNames[key] : match;
        });
    },

    /**
     * @description Translates node by its templates into C++ or python code.
     * @param {string} language - "cpp" or "python"
     * @returns {string} code, python code is not indented
     */
    arduinoTranslate: function(language){
        let isCpp = language === "cpp";
        let lineEnd = isCpp ? ";\n" : "\n";
        let commentStart = isCpp ? "//" : "#";
        let names = {};

        //input wires, mandatory inputs must be connected
        for (let portName of this.arduinoInputs){
            names[portName] = this.arduinoInputWireName(portName);
            if (names[portName] === null && this.arduinoOptionalInputs.indexOf(portName) === -1){
                return `${commentStart} ERROR: ${this.NAME} input port ${portName} is not connected\n`;
            }
        }

        let pythonOnlyComment = !isCpp && !this.arduinoPythonTemplates;
        let templates = (isCpp || pythonOnlyComment) ? this.arduinoCppTemplates : this.arduinoPythonTemplates;
        let template = templates.find(function(templateObj){
            return (templateObj.requires || []).every(function(portName){ return names[portName] !== null; });
        });
        if (!template) return `${commentStart} ERROR: ${this.NAME} has no template for connected inputs\n`;

        let outWires = this.arduinoOutputWireNames(this.arduinoOutput);
        let code = "";

        if (pythonOnlyComment){
            //node calls Arduino API which doesn't exist in python, outputs get default value to keep python program running
            code += `# ${this.NAME} is Arduino only: ${this.arduinoFillTemplate(template.code, $.extend({out: "out"}, names))}\n`;
            for (let wireName of outWires) code += `${wireName} = 0\n`;
        }else if (outWires.length > 0){
            let firstWire = outWires[0];
            if (template.code.indexOf("{out}") > -1) code += this.arduinoFillTemplate(template.code, $.extend({out: firstWire}, names)) + lineEnd;
            else code += `${firstWire} = ${this.arduinoFillTemplate(template.code, names)}` + lineEnd;
            for (let wireName of outWires.slice(1)) code += `${wireName} = ${firstWire}` + lineEnd;    //function is called once, other wires get copy
        }else{
            let noOutCode = (template.noOut !== undefined) ? template.noOut : template.code;
            if (noOutCode.length > 0) code += this.arduinoFillTemplate(noOutCode, names) + lineEnd;
        }

        //python error pass through, C++ error wires only define execution order
        if (!isCpp && this.arduinoErrorPorts.length === 2){
            let errorIn = this.arduinoInputWireName(this.arduinoErrorPorts[0]);
            for (let wireName of this.arduinoOutputWireNames(this.arduinoErrorPorts[1])) code += `${wireName} = ${errorIn !== null ? errorIn : "None"}\n`;
        }

        return code;
    },

});
