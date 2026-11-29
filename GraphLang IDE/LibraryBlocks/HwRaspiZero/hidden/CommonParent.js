/**
 *  @author LuboJ
 *  @description Common parent for Raspberry Pi (Linux) nodes in HwRaspiZero Random, Time, String, File, Console, IO.Gpio,
 *  Serial, I2C and SPI folders. Generated code is plain C++17 for g++ on Linux (Raspberry Pi OS / Debian) and python 3,
 *  no external library is needed (buses and GPIO use Linux kernel interfaces /dev/serial0, /dev/i2c-1, /dev/spidev0.0,
 *  /dev/gpiochip0 directly). Node defines:
 *      raspiInputs             - input port names used in templates as {portName}
 *      raspiOptionalInputs     - input ports which can stay unconnected (template requiring them is skipped)
 *      raspiOutput             - output port name or null, result is evaluated once into first wire, other wires get copy
 *      raspiErrorPorts         - [errorIn, errorOut] names, python copies errorIn into errorOut, C++ uses them only for execution order
 *      raspiCppTemplates       - list of {code, requires, noOut}, first template whose required optional inputs are connected is used,
 *                                code is expression (assigned to output wire) or statement when it contains {out},
 *                                noOut is used when output is not connected, {id} is node id usable in variable names
 *      raspiPythonTemplates    - same for python
 *      raspiCppImports         - C++ #include lines
 *      raspiPythonImports      - python import lines
 *      raspiCppHelper          - C++ helper functions (one string per family, same string from more nodes is added only once)
 *      raspiPythonHelper       - python helper functions (same rule)
 *      raspiCppLibraries       - linker libraries (-l), empty for all current nodes
 */
HwRaspiZero.CommonParent = GraphLang.UserDefinedNode.extend({
    NAME: "HwRaspiZero.CommonParent",

    raspiInputs: [],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: [],
    raspiCppTemplates: [],
    raspiPythonTemplates: [],
    raspiCppImports: [],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",
    raspiCppLibraries: [],

    /**
     * @description C++ includes needed by node.
     * @returns {Array<string>}
     */
    translateToCppCodeImport: function(){
        return this.raspiCppImports;
    },

    /**
     * @description C++ libraries for linker.
     * @returns {Array<string>}
     */
    translateToCppCodeLibraries: function(){
        return this.raspiCppLibraries;
    },

    /**
     * @description C++ helper functions placed before main(), translator removes duplicities so family helper is there once.
     * @returns {string}
     */
    translateToCppCodeTypeDefinition: function(){
        return this.raspiCppHelper;
    },

    /**
     * @description Python imports needed by node.
     * @returns {Array<string>}
     */
    translateToPythonCodeImport: function(){
        return this.raspiPythonImports;
    },

    /**
     * @description Python helper functions placed before main(), added once per program.
     * @returns {string}
     */
    translateToPythonCodeTypeDefinition: function(){
        return this.raspiPythonHelper;
    },

    /**
     * @description Returns wire variable name connected to input port or null when port does not exist or it's not connected.
     * @param {string} portName - input port name
     * @returns {string|null}
     */
    raspiInputWireName: function(portName){
        let port = this.getInputPort(portName);
        if (!port || port.getConnections().getSize() === 0) return null;
        return port.getConnections().first().getVariableName();
    },

    /**
     * @description Returns variable names of all wires connected to output port.
     * @param {string} portName - output port name
     * @returns {Array<string>}
     */
    raspiOutputWireNames: function(portName){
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
    raspiFillTemplate: function(template, names){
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
    raspiTranslate: function(language){
        let isCpp = language === "cpp";
        let lineEnd = isCpp ? ";\n" : "\n";
        let commentStart = isCpp ? "//" : "#";
        let names = {};

        //input wires, mandatory inputs must be connected
        for (let portName of this.raspiInputs){
            names[portName] = this.raspiInputWireName(portName);
            if (names[portName] === null && this.raspiOptionalInputs.indexOf(portName) === -1){
                return `${commentStart} ERROR: ${this.NAME} input port ${portName} is not connected\n`;
            }
        }

        let templates = isCpp ? this.raspiCppTemplates : this.raspiPythonTemplates;
        let template = templates.find(function(templateObj){
            return (templateObj.requires || []).every(function(portName){ return names[portName] !== null; });
        });
        if (!template) return `${commentStart} ERROR: ${this.NAME} has no template for connected inputs\n`;

        let outWires = this.raspiOutputWireNames(this.raspiOutput);
        let code = "";

        if (outWires.length > 0){
            let firstWire = outWires[0];
            if (template.code.indexOf("{out}") > -1) code += this.raspiFillTemplate(template.code, $.extend({out: firstWire}, names)) + lineEnd;
            else code += `${firstWire} = ${this.raspiFillTemplate(template.code, names)}` + lineEnd;
            for (let wireName of outWires.slice(1)) code += `${wireName} = ${firstWire}` + lineEnd;    //function is called once, other wires get copy
        }else{
            let noOutCode = (template.noOut !== undefined) ? template.noOut : template.code;
            if (noOutCode.length > 0) code += this.raspiFillTemplate(noOutCode, names) + lineEnd;
        }

        //python error pass through, C++ error wires only define execution order
        if (!isCpp && this.raspiErrorPorts.length === 2){
            let errorIn = this.raspiInputWireName(this.raspiErrorPorts[0]);
            for (let wireName of this.raspiOutputWireNames(this.raspiErrorPorts[1])) code += `${wireName} = ${errorIn !== null ? errorIn : "None"}\n`;
        }

        return code;
    },

    /**
     * @description C++ translation from raspiCppTemplates.
     * @returns {string} C++ code
     */
    translateToCppCode: function(){
        return this.raspiTranslate("cpp");
    },

    /**
     * @description Python translation from raspiPythonTemplates.
     * @returns {string} python code (not indented)
     */
    translateToPythonCode: function(funcParams){
        return this.raspiTranslate("python");
    },

});
