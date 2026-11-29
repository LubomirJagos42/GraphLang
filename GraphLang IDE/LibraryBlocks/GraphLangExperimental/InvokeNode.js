/**
 *  @class GraphLang.Shapes.ItemsNode.InvokeNode
 *  @author LuboJ
 *  @description Calls function from shared library (.dll on Windows, .so on Linux), works like the LabVIEW Call Library Function
 *  node configured by the "Import Shared Library" wizard.
 *
 *  Usage (right click on node):
 *      1. "Select library (.dll/.so) and header (.h)..." - pick both files in file dialog (or one after other). Library export table
 *         (PE / ELF) is read to know which functions really exist, header .h is parsed for C prototypes to know parameter and
 *         return datatypes (compiled library does not contain datatypes).
 *      2. "Choose function..." - dialog with functions found in header, rows with input ports (left) are created for parameters,
 *         pointer parameters have also output port (right) with value after call, last row is "return" output.
 *      3. Library path used in generated code can be changed, browser gives only file name (not full path).
 *
 *  Generated C++ loads library at runtime (LoadLibrary/GetProcAddress on Windows, dlopen/dlsym on Linux), so header file nor
 *  link flags are not needed during compilation. Generated Python uses ctypes.
 *
 *  Parameter rows can be changed by right click on row: pass mode (value, pointer, array, string, string buffer, handle),
 *  C type, rename, remove, add parameter (for libraries without header).
 */
GraphLang.Shapes.ItemsNode.InvokeNode = draw2d.shape.layout.VerticalLayout.extend({

    NAME: "GraphLang.Shapes.ItemsNode.InvokeNode",

    init : function(attr)
    {
        this._super($.extend({bgColor:"#dbddde", color:"#7a7a7a", stroke:1, radius:3},attr));

        this.invokeConfig = GraphLang.Utils.InvokeNodeLib.createEmptyConfig();
        this.rowFigures = [];

        this.classLabel = new GraphLang.Shapes.ItemsNode.InvokeNodeRow({
            text: "InvokeNode",
            stroke: 1,
            fontColor: "#5856d6",
            bgColor: "#f7f7f7",
            radius: this.getRadius(),
            padding: 6,
            resizeable: true
        });
        this.classLabel.userData = {invokeRowKind: "header"};
        this.add(this.classLabel);
        this.classLabel.on("contextmenu", (emitter, event) => this.showNodeContextMenu(event));
        this.classLabel.on("dblclick", () => this.showFunctionDialog());

        this.on("contextmenu", (emitter, event) => this.showNodeContextMenu(event));

        this.persistPorts = false;

        //DEFAULT EXECUTION ORDER
        this.userData = {};
        this.userData.executionOrder = -1;
        this.userData.wasTranslatedToCppCode = false;

        this.rebuildRows();
    },

    /**
     *  @method isInvokeNode
     *  @returns {boolean} true, used by execution order calculation, this items node has ports directly on itself (not on item labels)
     */
    isInvokeNode: function(){
        return true;
    },

    /*****************************************************************************************************************
     *  ROWS AND PORTS
     *****************************************************************************************************************/

    /**
     *  @method getRowsDefinition
     *  @description Returns list of rows which should be displayed for current configuration.
     *  @returns {Array} [{kind: "param"|"return"|"info", text, paramIndex, inPortName, outPortName, inDatatype, outDatatype}]
     */
    getRowsDefinition: function(){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let selected = this.invokeConfig.selected;
        let rows = [];

        if (!selected){
            let info = "right click > Select library";
            if (this.invokeConfig.libraryFileName || this.invokeConfig.headerFileName) info = "right click > Choose function";
            rows.push({kind: "info", text: info});
            return rows;
        }

        selected.params.forEach((param, paramIndex) => {
            let portInfo = lib.getParamPortInfo(param);
            rows.push({
                kind: "param",
                paramIndex: paramIndex,
                text: `${param.name} : ${lib.getParamDisplayType(param)}`,
                inPortName: `in_${param.name}`,
                outPortName: portInfo.hasOutput ? `out_${param.name}` : null,
                inDatatype: portInfo.datatype,
                outDatatype: portInfo.datatype,
                isSupported: portInfo.isSupported
            });
        });

        let returnInfo = lib.getReturnPortInfo(selected.returnType);
        if (returnInfo.hasOutput){
            rows.push({
                kind: "return",
                text: `return : ${lib.getTypeDisplayText(selected.returnType)}`,
                inPortName: null,
                outPortName: "return",
                outDatatype: returnInfo.datatype,
                isSupported: returnInfo.isSupported
            });
        }
        if (rows.length == 0) rows.push({kind: "info", text: "void (no params, no return)"});

        return rows;
    },

    /**
     *  @method rebuildRows
     *  @description Recreates row labels and ports by current configuration. Ports with same name are kept (wires stay connected),
     *  other ports are removed together with their wires.
     */
    rebuildRows: function(){
        let lib = GraphLang.Utils.InvokeNodeLib;

        //header text
        this.classLabel.setText(this.getHeaderText());

        //remove old rows
        this.rowFigures.forEach((rowObj) => this.remove(rowObj));
        this.rowFigures = [];

        let rows = this.getRowsDefinition();
        let wantedPorts = {};

        rows.forEach((rowDef, rowIndex) => {
            let rowObj = new GraphLang.Shapes.ItemsNode.InvokeNodeRow({
                text: rowDef.text,
                stroke: 0,
                radius: 0,
                bgColor: null,
                padding: {left: 12, top: 3, right: 12, bottom: 4},
                fontColor: rowDef.kind == "info" ? "#8a8a8a" : (rowDef.isSupported === false ? "#d0021b" : "#303030"),
                fontSize: 11,
                resizeable: true
            });
            rowObj.userData = {invokeRowKind: rowDef.kind, invokeParamIndex: rowDef.paramIndex};
            rowObj.on("contextmenu", (emitter, event) => {
                if (rowDef.kind == "param") this.showParamContextMenu(rowDef.paramIndex, event);
                else this.showNodeContextMenu(event);
            });
            rowObj.on("dblclick", () => {
                if (rowDef.kind == "info") this.selectLibraryFiles();
            });
            this.add(rowObj);
            this.rowFigures.push(rowObj);

            //row index inside layout children, header has index 0
            if (rowDef.inPortName) wantedPorts[rowDef.inPortName] = {type: "input", rowIndex: rowIndex + 1, datatype: rowDef.inDatatype};
            if (rowDef.outPortName) wantedPorts[rowDef.outPortName] = {type: "output", rowIndex: rowIndex + 1, datatype: rowDef.outDatatype};
        });

        //remove ports which are not needed anymore (and wires connected to them)
        let portsToRemove = [];
        this.getPorts().each((portIndex, portObj) => {
            let wanted = wantedPorts[portObj.getName()];
            let portType = portObj instanceof draw2d.InputPort ? "input" : "output";
            if (!wanted || wanted.type != portType) portsToRemove.push(portObj);
        });
        portsToRemove.forEach((portObj) => {
            if (portObj.getCanvas() !== null){
                let connections = portObj.getConnections().clone();
                connections.each((connIndex, connObj) => portObj.getCanvas().remove(connObj));
            }
            this.removePort(portObj);
        });

        //create new ports, update datatype and position of existing
        Object.keys(wantedPorts).forEach((portName) => {
            let wanted = wantedPorts[portName];
            let portObj = wanted.type == "input" ? this.getInputPort(portName) : this.getOutputPort(portName);
            let locator = new GraphLang.Shapes.ItemsNode.InvokeNodeRowPortLocator({rowIndex: wanted.rowIndex, side: wanted.type == "input" ? "left" : "right"});
            if (!portObj){
                portObj = this.createPort(wanted.type, locator);
                portObj.setName(portName);
                portObj.setBackgroundColor("#37B1DE");
                portObj.setMaxFanOut(20);
                portObj.setConnectionDirection(wanted.type == "input" ? 3 : 1);
            }else{
                portObj.setLocator(locator);
            }
            if (!portObj.userData) portObj.userData = {};
            portObj.userData.datatype = wanted.datatype;
            portObj.userData.connectionMandatory = false;
            if (portObj.userData.executionOrder === undefined) portObj.userData.executionOrder = -1;
        });

        this.setDimension(1, 1);
        this.portRelayoutRequired = true;
        this.layoutPorts();
        this.repaint();

        return this;
    },

    /**
     *  @method setDimension
     *  @description Layout is resized when rows change, ports must follow rows.
     */
    setDimension: function(w, h){
        this._super(w, h);
        this.portRelayoutRequired = true;
        if (this.rowFigures) this.layoutPorts();
        return this;
    },

    /**
     *  @method getRowCenterY
     *  @param {Number} childIndex - index in layout children (0 = header)
     *  @returns {Number} y coordinate of row center relative to node
     */
    getRowCenterY: function(childIndex){
        let y = this.getStroke() + this.padding.top;
        for (let i = 0; i < childIndex && i < this.children.getSize(); i++){
            let childFig = this.children.get(i).figure;
            if (childFig.isVisible()) y += childFig.getHeight() + this.gap;
        }
        if (childIndex < this.children.getSize()) y += this.children.get(childIndex).figure.getHeight()/2;
        return y;
    },

    getHeaderText: function(){
        let cfg = this.invokeConfig;
        let libName = cfg.libraryFileName ? cfg.libraryFileName : (cfg.headerFileName ? cfg.headerFileName : "");
        if (cfg.selected) return libName ? `${libName} : ${cfg.selected.name}()` : `${cfg.selected.name}()`;
        if (libName) return `InvokeNode ${libName}`;
        return "InvokeNode";
    },

    /*****************************************************************************************************************
     *  CONTEXT MENUS
     *****************************************************************************************************************/

    showNodeContextMenu: function(event){
        let cfg = this.invokeConfig;
        let items = {
            "selectFiles":  {name: "Select library (.dll/.so) and header (.h)..."},
            "chooseFunction": {name: "Choose function...", disabled: !(cfg.functions.length > 0 || cfg.exports.length > 0)},
            "sep1": "---------",
            "libraryPath": {name: `Library path in code: ${cfg.libraryPath ? cfg.libraryPath : "(not set)"}`},
            "callingConvention": {
                name: "Calling convention",
                items: {
                    "cc_cdecl": {name: (this.getCallingConvention() == "cdecl" ? "&#10004; " : "") + "C (cdecl)", isHtmlName: true},
                    "cc_stdcall": {name: (this.getCallingConvention() == "stdcall" ? "&#10004; " : "") + "stdcall (WINAPI)", isHtmlName: true}
                }
            },
            "addParam": {name: "Add parameter...", disabled: !cfg.selected},
            "returnType": {name: "Change return type...", disabled: !cfg.selected},
            "sep2": "---------",
            "showPrototype": {name: "Show prototype & info", disabled: !cfg.selected && !cfg.libraryFileName && !cfg.headerFileName}
        };

        this.openContextMenu(event, items, (key) => {
            switch(key){
                case "selectFiles":     this.selectLibraryFiles(); break;
                case "chooseFunction":  this.showFunctionDialog(); break;
                case "libraryPath":     this.askLibraryPath(); break;
                case "cc_cdecl":        this.setCallingConvention("cdecl"); break;
                case "cc_stdcall":      this.setCallingConvention("stdcall"); break;
                case "addParam":        this.addParamInteractive(); break;
                case "returnType":      this.changeReturnTypeInteractive(); break;
                case "showPrototype":   alert(this.getInfoText()); break;
            }
        });
    },

    showParamContextMenu: function(paramIndex, event){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let param = this.invokeConfig.selected.params[paramIndex];
        let modes = lib.getAllowedModes(param.cls);
        let modeItems = {};
        modes.forEach((mode) => {
            modeItems["mode_" + mode] = {name: (param.mode == mode ? "&#10004; " : "") + lib.MODE_DESCRIPTION[mode], isHtmlName: true};
        });

        let items = {
            "passAs": {name: "Pass parameter as", items: modeItems},
            "changeType": {name: `Change C type (${param.ctype})...`},
            "rename": {name: "Rename..."},
            "sep1": "---------",
            "moveUp": {name: "Move up", disabled: paramIndex == 0},
            "moveDown": {name: "Move down", disabled: paramIndex == this.invokeConfig.selected.params.length - 1},
            "addParam": {name: "Add parameter..."},
            "remove": {name: "Remove parameter"}
        };
        if (param.mode == "stringBuffer") items["bufferSize"] = {name: `String buffer size (${param.bufferSize})...`};

        this.openContextMenu(event, items, (key) => {
            let params = this.invokeConfig.selected.params;
            if (key.startsWith("mode_")){
                param.mode = key.substring(5);
                this.rebuildRows();
                return;
            }
            switch(key){
                case "changeType": {
                    let newType = window.prompt("C type of parameter (ie. double, const char*, int*, uint8_t*):", param.ctype);
                    if (newType !== null && newType.trim() !== ""){
                        let newParam = lib.createParam(param.name, newType.trim(), {});
                        params[paramIndex] = newParam;
                        this.rebuildRows();
                    }
                    break;
                }
                case "rename": {
                    let newName = window.prompt("Parameter name:", param.name);
                    if (newName !== null){
                        newName = lib.sanitizeIdentifier(newName);
                        if (newName !== "" && !params.some((p, i) => i != paramIndex && p.name == newName)){
                            param.name = newName;
                            this.rebuildRows();
                        }
                    }
                    break;
                }
                case "moveUp":
                    params.splice(paramIndex - 1, 0, params.splice(paramIndex, 1)[0]);
                    this.rebuildRows();
                    break;
                case "moveDown":
                    params.splice(paramIndex + 1, 0, params.splice(paramIndex, 1)[0]);
                    this.rebuildRows();
                    break;
                case "addParam":
                    this.addParamInteractive(paramIndex + 1);
                    break;
                case "remove":
                    params.splice(paramIndex, 1);
                    this.rebuildRows();
                    break;
                case "bufferSize": {
                    let newSize = parseInt(window.prompt("Size of char buffer passed to function (bytes):", param.bufferSize));
                    if (!isNaN(newSize) && newSize > 0) param.bufferSize = newSize;
                    this.rebuildRows();
                    break;
                }
            }
        });
    },

    openContextMenu: function(event, items, callbackFunction){
        $.contextMenu({
            selector: 'body',
            events: {
                hide: function(){ $.contextMenu('destroy'); }
            },
            callback: function(key, options){
                setTimeout(() => callbackFunction(key), 10);
            },
            x: event.x,
            y: event.y,
            items: items
        });
    },

    /*****************************************************************************************************************
     *  INTERACTIVE CONFIGURATION
     *****************************************************************************************************************/

    /**
     *  @method selectLibraryFiles
     *  @description Opens file dialog, user can select library and header together. Files are recognized by content
     *  (MZ = Windows PE, \x7fELF = Linux ELF, otherwise text header).
     */
    selectLibraryFiles: function(){
        let fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.multiple = true;
        fileInput.accept = ".dll,.so,.dylib,.h,.hpp,.hh,.hxx,.inc,*";
        fileInput.style.display = "none";
        document.body.appendChild(fileInput);
        fileInput.addEventListener("change", async () => {
            let files = Array.from(fileInput.files);
            document.body.removeChild(fileInput);
            if (files.length == 0) return;
            try{
                let message = await this.loadFiles(files);
                if (message) alert(message);
                if (this.invokeConfig.functions.length > 0 || this.invokeConfig.exports.length > 0) this.showFunctionDialog();
            }catch(e){
                console.error(e);
                alert("InvokeNode: error reading files: " + e);
            }
        });
        fileInput.click();
    },

    /**
     *  @method loadFiles
     *  @param {File[]} files
     *  @returns {Promise<string>} warning message or empty string
     */
    loadFiles: async function(files){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let messages = [];
        for (let fileObj of files){
            let buffer = await fileObj.arrayBuffer();
            let binaryInfo = lib.parseLibraryExports(buffer);
            if (binaryInfo.format != "unknown"){
                this.setLibraryInfo(fileObj.name, binaryInfo);
                if (binaryInfo.error) messages.push(`${fileObj.name}: ${binaryInfo.error}`);
                else messages.push(`${fileObj.name}: ${binaryInfo.format} ${binaryInfo.arch}, ${binaryInfo.exports.length} exported functions`);
            }else{
                let text = new TextDecoder("utf-8").decode(buffer);
                this.setHeaderText(fileObj.name, text);
                messages.push(`${fileObj.name}: ${this.invokeConfig.functions.length} function prototypes found`);
            }
        }
        console.log("InvokeNode: " + messages.join("; "));
        return "";
    },

    /**
     *  @method setLibraryInfo
     *  @param {string} fileName
     *  @param {Object} binaryInfo - result of GraphLang.Utils.InvokeNodeLib.parseLibraryExports()
     */
    setLibraryInfo: function(fileName, binaryInfo){
        let cfg = this.invokeConfig;
        cfg.libraryFileName = fileName;
        cfg.libraryFormat = binaryInfo.format;
        cfg.libraryArch = binaryInfo.arch;
        cfg.exports = binaryInfo.exports;
        cfg.libraryPath = binaryInfo.format == "PE" ? fileName : "./" + fileName;
        GraphLang.Utils.InvokeNodeLib.matchFunctionsToExports(cfg.functions, cfg.exports);
        if (cfg.selected) GraphLang.Utils.InvokeNodeLib.matchFunctionsToExports([cfg.selected], cfg.exports);
        this.rebuildRows();
    },

    /**
     *  @method setHeaderText
     *  @param {string} fileName
     *  @param {string} headerText - content of .h file
     */
    setHeaderText: function(fileName, headerText){
        let cfg = this.invokeConfig;
        cfg.headerFileName = fileName;
        cfg.functions = GraphLang.Utils.InvokeNodeLib.parseHeader(headerText);
        GraphLang.Utils.InvokeNodeLib.matchFunctionsToExports(cfg.functions, cfg.exports);
        this.rebuildRows();
    },

    /**
     *  @method selectFunction
     *  @param {string} functionName - function from header (or exported symbol name when there is no header)
     *  @returns {boolean} true when function was found
     */
    selectFunction: function(functionName){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let cfg = this.invokeConfig;
        let funcObj = cfg.functions.find((f) => f.name == functionName);
        if (funcObj){
            cfg.selected = JSON.parse(JSON.stringify(funcObj));
        }else if (cfg.exports.indexOf(functionName) > -1){
            //no prototype in header, function without params returning int, user has to add params manually like in LabVIEW
            cfg.selected = {
                name: functionName,
                symbol: functionName,
                callingConvention: "",
                variadic: false,
                returnType: lib.classifyCType("int", {}),
                params: [],
                isManual: true
            };
        }else{
            return false;
        }
        this.rebuildRows();
        return true;
    },

    getCallingConvention: function(){
        let cfg = this.invokeConfig;
        if (cfg.selected && cfg.selected.callingConvention) return cfg.selected.callingConvention;
        return cfg.callingConvention ? cfg.callingConvention : "cdecl";
    },

    setCallingConvention: function(cc){
        this.invokeConfig.callingConvention = cc;
        if (this.invokeConfig.selected) this.invokeConfig.selected.callingConvention = cc;
    },

    askLibraryPath: function(){
        let newPath = window.prompt(
            "Library path used in generated code (where program runs, ie. C:/libs/mylib.dll, ./libmylib.so, /usr/lib/libm.so.6):",
            this.invokeConfig.libraryPath
        );
        if (newPath !== null){
            this.invokeConfig.libraryPath = newPath.trim();
        }
    },

    addParamInteractive: function(insertIndex){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let selected = this.invokeConfig.selected;
        if (!selected) return;
        let declaration = window.prompt("New parameter C declaration (ie. double x, const char* name, int* result):", "int param" + selected.params.length);
        if (declaration === null || declaration.trim() === "") return;
        let parsed = lib.parseParamDeclaration(declaration.trim(), selected.params.length, {});
        if (!parsed) return;
        if (selected.params.some((p) => p.name == parsed.name)) parsed.name = parsed.name + "_" + selected.params.length;
        if (insertIndex === undefined) selected.params.push(parsed);
        else selected.params.splice(insertIndex, 0, parsed);
        this.rebuildRows();
    },

    changeReturnTypeInteractive: function(){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let selected = this.invokeConfig.selected;
        if (!selected) return;
        let newType = window.prompt("Return C type (ie. void, int, double, const char*):", selected.returnType.ctype);
        if (newType === null || newType.trim() === "") return;
        selected.returnType = lib.classifyCType(newType.trim(), {});
        this.rebuildRows();
    },

    getInfoText: function(){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let cfg = this.invokeConfig;
        let text = "";
        text += `Library: ${cfg.libraryFileName ? cfg.libraryFileName + " (" + cfg.libraryFormat + " " + cfg.libraryArch + ", " + cfg.exports.length + " exports)" : "-"}\n`;
        text += `Header: ${cfg.headerFileName ? cfg.headerFileName + " (" + cfg.functions.length + " prototypes)" : "-"}\n`;
        text += `Path in generated code: ${cfg.libraryPath ? cfg.libraryPath : "-"}\n`;
        text += `Calling convention: ${this.getCallingConvention()}\n`;
        if (cfg.selected){
            text += `\nPrototype:\n${lib.getPrototypeText(cfg.selected)}\n`;
            text += `Symbol: ${cfg.selected.symbol ? cfg.selected.symbol : "(not found in library)"}\n`;
        }
        return text;
    },

    /**
     *  @method showFunctionDialog
     *  @description jQuery UI dialog with function list (search, found in library status), library path and calling convention.
     */
    showFunctionDialog: function(){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let cfg = this.invokeConfig;

        //list = header functions, then exports without prototype
        let listItems = [];
        cfg.functions.forEach((f) => {
            let inLibrary = cfg.exports.length == 0 ? null : (f.symbol ? true : false);
            listItems.push({value: f.name, text: (inLibrary === false ? "\u2717 " : (inLibrary ? "\u2714 " : "")) + lib.getPrototypeText(f), disabled: inLibrary === false});
        });
        let headerNames = new Set(cfg.functions.map((f) => f.symbol).filter((s) => s));
        cfg.exports.forEach((exportName) => {
            if (!headerNames.has(exportName)) listItems.push({value: exportName, text: `? ${exportName}  (no prototype in header, params added manually)`, disabled: false});
        });

        let dialogDiv = $('<div title="InvokeNode - choose library function" style="font-size:12px"></div>');
        let infoDiv = $('<div style="margin-bottom:6px"></div>');
        infoDiv.text(
            `Library: ${cfg.libraryFileName ? cfg.libraryFileName + " (" + cfg.libraryFormat + " " + cfg.libraryArch + ", " + cfg.exports.length + " exports)" : "not selected"}   |   ` +
            `Header: ${cfg.headerFileName ? cfg.headerFileName + " (" + cfg.functions.length + " prototypes)" : "not selected"}`
        );
        let searchInput = $('<input type="text" placeholder="search function..." style="width:100%;box-sizing:border-box;margin-bottom:4px"/>');
        let selectObj = $('<select size="16" style="width:100%;font-family:monospace;font-size:12px"></select>');
        let pathInput = $('<input type="text" style="width:100%;box-sizing:border-box"/>').val(cfg.libraryPath);
        let ccSelect = $('<select><option value="cdecl">C (cdecl)</option><option value="stdcall">stdcall (WINAPI)</option></select>').val(this.getCallingConvention());

        let fillList = (filterText) => {
            selectObj.empty();
            filterText = filterText.toLowerCase();
            listItems.forEach((item) => {
                if (filterText && item.text.toLowerCase().indexOf(filterText) == -1) return;
                let optionObj = $('<option></option>').val(item.value).text(item.text);
                if (item.disabled) optionObj.attr("disabled", "disabled").css("color", "#a0a0a0");
                selectObj.append(optionObj);
            });
            if (cfg.selected) selectObj.val(cfg.selected.name);
        };
        fillList("");
        searchInput.on("input", () => fillList(searchInput.val()));

        //when function has calling convention in header show it
        selectObj.on("change", () => {
            let f = cfg.functions.find((fn) => fn.name == selectObj.val());
            if (f && f.callingConvention) ccSelect.val(f.callingConvention);
        });

        dialogDiv.append(infoDiv, searchInput, selectObj,
            $('<div style="margin-top:6px">Library path in generated code (browser knows only file name, set path where program runs):</div>'), pathInput,
            $('<div style="margin-top:6px">Calling convention (Windows 32bit only, ignored elsewhere): </div>').append(ccSelect),
            $('<div style="margin-top:6px;color:#707070">\u2714 found in library, \u2717 prototype in header but not exported by library</div>')
        );

        let applyFunction = () => {
            let functionName = selectObj.val();
            cfg.libraryPath = pathInput.val().trim();
            if (functionName){
                this.selectFunction(functionName);
                this.setCallingConvention(ccSelect.val());
            }
            dialogDiv.dialog("close");
        };
        selectObj.on("dblclick", applyFunction);

        dialogDiv.dialog({
            modal: true,
            width: 720,
            buttons: {
                "Select library files...": () => { dialogDiv.dialog("close"); this.selectLibraryFiles(); },
                "OK": applyFunction,
                "Cancel": () => dialogDiv.dialog("close")
            },
            close: () => dialogDiv.remove()
        });
        searchInput.focus();
    },

    /*****************************************************************************************************************
     *  PERSISTENCE
     *****************************************************************************************************************/

    getPersistentAttributes : function()
    {
        let memento = this._super();
        memento.name = this.classLabel.getText();
        memento.invokeConfig = JSON.parse(JSON.stringify(this.invokeConfig));
        return memento;
    },

    setPersistentAttributes : function(memento)
    {
        this._super(memento);
        if (memento.invokeConfig){
            this.invokeConfig = $.extend(GraphLang.Utils.InvokeNodeLib.createEmptyConfig(), memento.invokeConfig);
        }
        this.rebuildRows();
        return this;
    },

    /*****************************************************************************************************************
     *  CODE TRANSLATION
     *****************************************************************************************************************/

    /**
     *  @method getInputExpression
     *  @param {string} portName
     *  @returns {string|null} wire variable name connected to input port or null
     */
    getInputWireName: function(portName){
        let portObj = this.getInputPort(portName);
        if (portObj && portObj.getConnections().getSize() > 0) return portObj.getConnections().first().getVariableName();
        return null;
    },

    getOutputWireNames: function(portName){
        let names = [];
        let portObj = this.getOutputPort(portName);
        if (portObj) portObj.getConnections().each((connIndex, connObj) => names.push(connObj.getVariableName()));
        return names;
    },

    getVariablePrefix: function(){
        return "invokeNode_" + this.getId().replaceAll('-', '');
    },

    translateToCppCodeImport: function(){
        return [
            "#include <cstdio>",
            "#include <cstdint>",
            "#include <cstddef>",
            "#include <string>",
            "#include <vector>",
            "#ifdef _WIN32\n#ifndef WIN32_LEAN_AND_MEAN\n#define WIN32_LEAN_AND_MEAN\n#endif\n#include <windows.h>\n#else\n#include <dlfcn.h>\n#endif"
        ];
    },

    translateToCppCodeTypeDefinition: function(){
        return GraphLang.Utils.InvokeNodeLib.CPP_HELPER_CODE;
    },

    translateToCppCode: function(){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let cfg = this.invokeConfig;
        let selected = cfg.selected;
        let pfx = this.getVariablePrefix();
        let ind = "    ";
        let code = "";

        if (!selected) return `/* ERROR: InvokeNode ${this.getId()} has no library function selected (right click > Select library) */\n`;
        if (!cfg.libraryPath) return `/* ERROR: InvokeNode ${selected.name}() has no library path set (right click > Library path) */\n`;
        let unsupported = lib.getUnsupportedReason(selected);
        if (unsupported) return `/* ERROR: InvokeNode ${selected.name}(): ${unsupported} */\n`;

        let callingConvention = this.getCallingConvention() == "stdcall" ? "GRAPHLANG_INVOKE_STDCALL" : "GRAPHLANG_INVOKE_CDECL";
        let returnCpp = lib.getCppFunctionReturnType(selected.returnType);
        let argTypes = selected.params.map((p) => lib.getCppFunctionArgType(p));
        let symbol = selected.symbol ? selected.symbol : selected.name;

        code += `/* InvokeNode: ${lib.getPrototypeText(selected).replaceAll("*/", "* /")}  from ${cfg.libraryPath.replaceAll("*/", "* /")} */\n`;
        code += `{\n`;
        code += `${ind}typedef ${returnCpp} (${callingConvention} *${pfx}_function_t)(${argTypes.length > 0 ? argTypes.join(", ") : "void"});\n`;
        code += `${ind}static ${pfx}_function_t ${pfx}_function = (${pfx}_function_t) GraphLang_InvokeNode_getSymbol(${JSON.stringify(cfg.libraryPath)}, ${JSON.stringify(symbol)});\n`;

        //arguments preparation
        let callArgs = [];
        let outputAssignments = "";
        selected.params.forEach((param) => {
            let varName = `${pfx}_${param.name}`;
            let inWire = this.getInputWireName(`in_${param.name}`);
            let cpp = param.cls.cpp;
            let outWires = this.getOutputWireNames(`out_${param.name}`);
            switch(param.mode){
                case "value":
                    code += `${ind}${cpp} ${varName} = ${inWire ? inWire : "0"};\n`;
                    callArgs.push(varName);
                    break;
                case "pointer":
                    code += `${ind}${cpp} ${varName} = ${inWire ? inWire : "0"};\n`;
                    callArgs.push(param.cls.isRef ? varName : "&" + varName);
                    outWires.forEach((w) => outputAssignments += `${ind}${ind}${w} = ${varName};\n`);
                    break;
                case "array":
                    code += `${ind}std::vector<${cpp}> ${varName}${inWire ? `(${inWire}.begin(), ${inWire}.end())` : ""};\n`;
                    callArgs.push(`${varName}.data()`);
                    outWires.forEach((w) => outputAssignments += `${ind}${ind}${w}.assign(${varName}.begin(), ${varName}.end());\n`);
                    break;
                case "string":
                    code += `${ind}std::string ${varName} = ${inWire ? inWire : '""'};\n`;
                    callArgs.push(`${varName}.c_str()`);
                    break;
                case "wstring":
                    code += `${ind}std::string ${varName}_utf8 = ${inWire ? inWire : '""'};\n`;
                    code += `${ind}std::wstring ${varName}(${varName}_utf8.begin(), ${varName}_utf8.end());\n`;
                    callArgs.push(`${varName}.c_str()`);
                    break;
                case "stringBuffer":
                    code += `${ind}std::string ${varName}_input = ${inWire ? inWire : '""'};\n`;
                    code += `${ind}std::vector<char> ${varName}((${varName}_input.size() + 1 > ${param.bufferSize}) ? ${varName}_input.size() + 1 : ${param.bufferSize}, 0);\n`;
                    code += `${ind}${varName}_input.copy(${varName}.data(), ${varName}_input.size());\n`;
                    callArgs.push(`${varName}.data()`);
                    outWires.forEach((w) => outputAssignments += `${ind}${ind}${w} = std::string(${varName}.data());\n`);
                    break;
                case "handle":
                default:
                    code += `${ind}void* ${varName} = ${inWire ? "(void*)" + inWire : "NULL"};\n`;
                    callArgs.push(varName);
                    break;
            }
        });

        let callExpr = `${pfx}_function(${callArgs.join(", ")})`;
        let returnWires = this.getOutputWireNames("return");
        let returnInfo = lib.getReturnPortInfo(selected.returnType);

        code += `${ind}if (${pfx}_function != NULL){\n`;
        if (!returnInfo.hasOutput){
            code += `${ind}${ind}${callExpr};\n`;
        }else if (returnInfo.mode == "string"){
            code += `${ind}${ind}const char* ${pfx}_return = ${callExpr};\n`;
            returnWires.forEach((w) => code += `${ind}${ind}${w} = ${pfx}_return ? std::string(${pfx}_return) : std::string();\n`);
        }else if (returnInfo.mode == "handle"){
            code += `${ind}${ind}void* ${pfx}_return = (void*)${callExpr};\n`;
            returnWires.forEach((w) => code += `${ind}${ind}${w} = ${pfx}_return;\n`);
        }else{
            code += `${ind}${ind}${returnCpp} ${pfx}_return = ${callExpr};\n`;
            returnWires.forEach((w) => code += `${ind}${ind}${w} = ${pfx}_return;\n`);
        }
        code += outputAssignments;
        code += `${ind}}\n`;
        code += `}\n`;

        return code;
    },

    translateToPythonCodeImport: function(){
        return "import ctypes";
    },

    translateToPythonCodeTypeDefinition: function(){
        return GraphLang.Utils.InvokeNodeLib.PYTHON_HELPER_CODE;
    },

    translateToPythonCode: function(){
        let lib = GraphLang.Utils.InvokeNodeLib;
        let cfg = this.invokeConfig;
        let selected = cfg.selected;
        let pfx = this.getVariablePrefix();
        let code = "";

        if (!selected) return `# ERROR: InvokeNode ${this.getId()} has no library function selected (right click > Select library)\n`;
        if (!cfg.libraryPath) return `# ERROR: InvokeNode ${selected.name}() has no library path set (right click > Library path)\n`;
        let unsupported = lib.getUnsupportedReason(selected);
        if (unsupported) return `# ERROR: InvokeNode ${selected.name}(): ${unsupported}\n`;

        let symbol = selected.symbol ? selected.symbol : selected.name;
        let stdcall = this.getCallingConvention() == "stdcall" ? "True" : "False";
        let fn = `${pfx}_function`;

        code += `# InvokeNode: ${lib.getPrototypeText(selected)}  from ${cfg.libraryPath}\n`;
        code += `${fn} = graphlang_invoke_get_function(${JSON.stringify(cfg.libraryPath)}, ${JSON.stringify(symbol)}, ${stdcall})\n`;
        code += `${fn}.argtypes = [${selected.params.map((p) => lib.getPythonArgType(p)).join(", ")}]\n`;
        code += `${fn}.restype = ${lib.getPythonReturnType(selected.returnType)}\n`;

        let callArgs = [];
        let outputAssignments = "";
        selected.params.forEach((param) => {
            let varName = `${pfx}_${param.name}`;
            let inWire = this.getInputWireName(`in_${param.name}`);
            let ct = param.cls.ctypes;
            let outWires = this.getOutputWireNames(`out_${param.name}`);
            let defaultValue = lib.getPythonDefaultValue(param.cls);
            switch(param.mode){
                case "value":
                    code += `${varName} = ${inWire ? inWire : defaultValue}\n`;
                    callArgs.push(varName);
                    break;
                case "pointer":
                    code += `${varName} = ${ct}(${inWire ? inWire : defaultValue})\n`;
                    callArgs.push(`ctypes.byref(${varName})`);
                    outWires.forEach((w) => outputAssignments += `${w} = ${varName}.value\n`);
                    break;
                case "array":
                    code += `${varName}_input = list(${inWire ? inWire : "[]"})\n`;
                    code += `${varName} = (${ct} * len(${varName}_input))(*${varName}_input)\n`;
                    callArgs.push(varName);
                    outWires.forEach((w) => outputAssignments += `${w} = list(${varName})\n`);
                    break;
                case "string":
                    code += `${varName} = str(${inWire ? inWire : '""'}).encode("utf-8")\n`;
                    callArgs.push(varName);
                    break;
                case "wstring":
                    code += `${varName} = str(${inWire ? inWire : '""'})\n`;
                    callArgs.push(varName);
                    break;
                case "stringBuffer":
                    code += `${varName}_input = str(${inWire ? inWire : '""'}).encode("utf-8")\n`;
                    code += `${varName} = ctypes.create_string_buffer(${varName}_input, max(len(${varName}_input) + 1, ${param.bufferSize}))\n`;
                    callArgs.push(varName);
                    outWires.forEach((w) => outputAssignments += `${w} = ${varName}.value.decode("utf-8", errors="replace")\n`);
                    break;
                case "handle":
                default:
                    code += `${varName} = ${inWire ? inWire : "None"}\n`;
                    callArgs.push(varName);
                    break;
            }
        });

        let callExpr = `${fn}(${callArgs.join(", ")})`;
        let returnWires = this.getOutputWireNames("return");
        let returnInfo = lib.getReturnPortInfo(selected.returnType);
        if (!returnInfo.hasOutput){
            code += `${callExpr}\n`;
        }else{
            code += `${pfx}_return = ${callExpr}\n`;
            returnWires.forEach((w) => {
                if (returnInfo.mode == "string") code += `${w} = ${pfx}_return.decode("utf-8", errors="replace") if ${pfx}_return is not None else ""\n`;
                else code += `${w} = ${pfx}_return\n`;
            });
        }
        code += outputAssignments;

        return code;
    }
});


/**
 *  @class GraphLang.Shapes.ItemsNode.InvokeNodeRow
 *  @description Row label of InvokeNode (header, parameter, return). Name intentionally does not contain "label", because execution order
 *  calculation treats items node children named label as items with own ports (PropertyNode), InvokeNode has ports on node itself.
 */
GraphLang.Shapes.ItemsNode.InvokeNodeRow = draw2d.shape.basic.Label.extend({
    NAME: "GraphLang.Shapes.ItemsNode.InvokeNodeRow",

    init: function(attr, setter, getter){
        this._super(attr, setter, getter);
        this.setSelectable(false);
        this.setDraggable(false);
    },

    //row text is generated from configuration, editing is done by context menu
    onDoubleClick: function(){
    }
});


/**
 *  @class GraphLang.Shapes.ItemsNode.InvokeNodeRowPortLocator
 *  @description Places InvokeNode port on left/right side at vertical center of row.
 */
GraphLang.Shapes.ItemsNode.InvokeNodeRowPortLocator = draw2d.layout.locator.PortLocator.extend({
    NAME: "GraphLang.Shapes.ItemsNode.InvokeNodeRowPortLocator",

    init: function(attr){
        this._super();
        attr = attr ? attr : {};
        this.rowIndex = attr.rowIndex ? attr.rowIndex : 0;
        this.side = attr.side ? attr.side : "left";
    },

    relocate: function(index, figure){
        let node = figure.getParent();
        let x = this.side == "left" ? 0 : node.getWidth();
        let y = typeof node.getRowCenterY === "function" ? node.getRowCenterY(this.rowIndex) : node.getHeight()/2;
        this.applyConsiderRotation(figure, x, y);
    }
});


/**
 *  @namespace GraphLang.Utils.InvokeNodeLib
 *  @description Helpers for InvokeNode: shared library export table reader (PE .dll, ELF .so), C header prototype parser,
 *  C type classification and mapping to GraphLang (C++) datatypes and python ctypes.
 */
GraphLang.Utils.InvokeNodeLib = {

    createEmptyConfig: function(){
        return {
            libraryFileName: "",
            libraryFormat: "",
            libraryArch: "",
            libraryPath: "",
            exports: [],
            headerFileName: "",
            functions: [],
            callingConvention: "cdecl",
            selected: null
        };
    },

    MODE_DESCRIPTION: {
        "value": "value",
        "pointer": "pointer to value (in/out)",
        "array": "array data pointer (in/out)",
        "string": "C string (const char*)",
        "wstring": "wide C string (const wchar_t*)",
        "stringBuffer": "string buffer (char*, in/out)",
        "handle": "pointer / handle (void*)"
    },

    /**
     *  Known C base types: cpp = datatype used in generated C++ (also wire datatype), ctypes = python ctypes type, category
     */
    BASE_TYPES: {
        "void":               {cpp: "void", ctypes: "None", category: "void"},
        "char":               {cpp: "char", ctypes: "ctypes.c_char", category: "char"},
        "signed char":        {cpp: "signed char", ctypes: "ctypes.c_byte", category: "int"},
        "unsigned char":      {cpp: "unsigned char", ctypes: "ctypes.c_ubyte", category: "int"},
        "short":              {cpp: "short", ctypes: "ctypes.c_short", category: "int"},
        "unsigned short":     {cpp: "unsigned short", ctypes: "ctypes.c_ushort", category: "int"},
        "int":                {cpp: "int", ctypes: "ctypes.c_int", category: "int"},
        "unsigned int":       {cpp: "unsigned int", ctypes: "ctypes.c_uint", category: "int"},
        "long":               {cpp: "long", ctypes: "ctypes.c_long", category: "int"},
        "unsigned long":      {cpp: "unsigned long", ctypes: "ctypes.c_ulong", category: "int"},
        "long long":          {cpp: "long long", ctypes: "ctypes.c_longlong", category: "int"},
        "unsigned long long": {cpp: "unsigned long long", ctypes: "ctypes.c_ulonglong", category: "int"},
        "float":              {cpp: "float", ctypes: "ctypes.c_float", category: "float"},
        "double":             {cpp: "double", ctypes: "ctypes.c_double", category: "float"},
        "long double":        {cpp: "long double", ctypes: "ctypes.c_longdouble", category: "float"},
        "bool":               {cpp: "bool", ctypes: "ctypes.c_bool", category: "bool"},
        "_Bool":              {cpp: "bool", ctypes: "ctypes.c_bool", category: "bool"},
        "wchar_t":            {cpp: "wchar_t", ctypes: "ctypes.c_wchar", category: "wchar"},
        "int8_t":             {cpp: "int8_t", ctypes: "ctypes.c_int8", category: "int"},
        "uint8_t":            {cpp: "uint8_t", ctypes: "ctypes.c_uint8", category: "int"},
        "int16_t":            {cpp: "int16_t", ctypes: "ctypes.c_int16", category: "int"},
        "uint16_t":           {cpp: "uint16_t", ctypes: "ctypes.c_uint16", category: "int"},
        "int32_t":            {cpp: "int32_t", ctypes: "ctypes.c_int32", category: "int"},
        "uint32_t":           {cpp: "uint32_t", ctypes: "ctypes.c_uint32", category: "int"},
        "int64_t":            {cpp: "int64_t", ctypes: "ctypes.c_int64", category: "int"},
        "uint64_t":           {cpp: "uint64_t", ctypes: "ctypes.c_uint64", category: "int"},
        "size_t":             {cpp: "size_t", ctypes: "ctypes.c_size_t", category: "int"},
        "ssize_t":            {cpp: "ptrdiff_t", ctypes: "ctypes.c_ssize_t", category: "int"},
        "ptrdiff_t":          {cpp: "ptrdiff_t", ctypes: "ctypes.c_ssize_t", category: "int"},
        "intptr_t":           {cpp: "intptr_t", ctypes: "ctypes.c_ssize_t", category: "int"},
        "uintptr_t":          {cpp: "uintptr_t", ctypes: "ctypes.c_size_t", category: "int"}
    },

    /**
     *  Well known typedefs (Windows API, GraphLang) which are not defined in user header
     */
    KNOWN_TYPEDEFS: {
        "BOOL": "int", "BOOLEAN": "unsigned char", "BYTE": "unsigned char", "CHAR": "char", "UCHAR": "unsigned char",
        "SHORT": "short", "USHORT": "unsigned short", "WORD": "unsigned short", "INT": "int", "UINT": "unsigned int",
        "LONG": "int", "ULONG": "unsigned int", "DWORD": "unsigned int", "LONGLONG": "long long", "ULONGLONG": "unsigned long long",
        "INT8": "int8_t", "UINT8": "uint8_t", "INT16": "int16_t", "UINT16": "uint16_t", "INT32": "int32_t", "UINT32": "uint32_t",
        "INT64": "int64_t", "UINT64": "uint64_t", "DWORD32": "uint32_t", "DWORD64": "uint64_t", "QWORD": "uint64_t",
        "FLOAT": "float", "DOUBLE": "double", "WCHAR": "wchar_t", "SIZE_T": "size_t", "HRESULT": "int",
        "LPSTR": "char*", "PSTR": "char*", "LPCSTR": "const char*", "PCSTR": "const char*",
        "LPWSTR": "wchar_t*", "PWSTR": "wchar_t*", "LPCWSTR": "const wchar_t*", "PCWSTR": "const wchar_t*",
        "LPVOID": "void*", "PVOID": "void*", "LPCVOID": "const void*", "HANDLE": "void*", "HMODULE": "void*", "HINSTANCE": "void*",
        "HWND": "void*", "HDC": "void*", "HKEY": "void*", "LPDWORD": "unsigned int*", "PDWORD": "unsigned int*",
        "LPBYTE": "unsigned char*", "PBYTE": "unsigned char*", "LPINT": "int*", "PINT": "int*", "LPBOOL": "int*",
        "uint": "unsigned int", "int32": "int", "string": "std::string"
    },

    sanitizeIdentifier: function(name){
        let result = String(name).replace(/[^A-Za-z0-9_]/g, "_");
        if (result.length > 0 && /^[0-9]/.test(result)) result = "_" + result;
        return result;
    },

    /*****************************************************************************************************************
     *  SHARED LIBRARY EXPORT TABLE
     *****************************************************************************************************************/

    /**
     *  @method parseLibraryExports
     *  @param {ArrayBuffer} buffer - content of .dll / .so file
     *  @returns {{format: string, arch: string, exports: string[], error: string}} format "PE" | "ELF" | "MachO" | "unknown"
     */
    parseLibraryExports: function(buffer){
        let bytes = new Uint8Array(buffer);
        try{
            if (bytes.length > 64 && bytes[0] == 0x4D && bytes[1] == 0x5A) return this.parsePeExports(buffer);
            if (bytes.length > 52 && bytes[0] == 0x7F && bytes[1] == 0x45 && bytes[2] == 0x4C && bytes[3] == 0x46) return this.parseElfExports(buffer);
            if (bytes.length > 4){
                let magic = new DataView(buffer).getUint32(0, false);
                if ([0xFEEDFACE, 0xFEEDFACF, 0xCEFAEDFE, 0xCFFAEDFE, 0xCAFEBABE].indexOf(magic) > -1){
                    return {format: "MachO", arch: "", exports: [], error: "macOS Mach-O export table is not supported, header prototypes are used without export check"};
                }
            }
        }catch(e){
            return {format: "unknown", arch: "", exports: [], error: "" + e};
        }
        return {format: "unknown", arch: "", exports: [], error: ""};
    },

    readCString: function(bytes, offset){
        let end = offset;
        while (end < bytes.length && bytes[end] !== 0) end++;
        let result = "";
        for (let i = offset; i < end; i++) result += String.fromCharCode(bytes[i]);
        return result;
    },

    /**
     *  @method parsePeExports
     *  @description Windows PE/COFF (.dll) export directory names.
     */
    parsePeExports: function(buffer){
        let dv = new DataView(buffer);
        let bytes = new Uint8Array(buffer);
        let peOffset = dv.getUint32(0x3C, true);
        if (dv.getUint32(peOffset, true) !== 0x00004550) return {format: "unknown", arch: "", exports: [], error: "MZ file without PE signature"};

        let coff = peOffset + 4;
        let machine = dv.getUint16(coff, true);
        let numberOfSections = dv.getUint16(coff + 2, true);
        let sizeOfOptionalHeader = dv.getUint16(coff + 16, true);
        let opt = coff + 20;
        let magic = dv.getUint16(opt, true);
        let is64 = magic == 0x20B;
        let archNames = {0x14C: "x86 (32bit)", 0x8664: "x64", 0xAA64: "ARM64", 0x1C0: "ARM", 0x1C4: "ARMv7"};
        let arch = archNames[machine] ? archNames[machine] : "machine 0x" + machine.toString(16);

        let numberOfRvaAndSizes = dv.getUint32(opt + (is64 ? 108 : 92), true);
        if (numberOfRvaAndSizes < 1) return {format: "PE", arch: arch, exports: [], error: "library has no export directory"};
        let exportRva = dv.getUint32(opt + (is64 ? 112 : 96), true);
        if (exportRva == 0) return {format: "PE", arch: arch, exports: [], error: "library has no exported functions"};

        let sections = [];
        let sectionTable = opt + sizeOfOptionalHeader;
        for (let i = 0; i < numberOfSections; i++){
            let s = sectionTable + i*40;
            sections.push({
                virtualSize: dv.getUint32(s + 8, true),
                virtualAddress: dv.getUint32(s + 12, true),
                sizeOfRawData: dv.getUint32(s + 16, true),
                pointerToRawData: dv.getUint32(s + 20, true)
            });
        }
        let rvaToOffset = (rva) => {
            for (let s of sections){
                let size = Math.max(s.virtualSize, s.sizeOfRawData);
                if (rva >= s.virtualAddress && rva < s.virtualAddress + size) return rva - s.virtualAddress + s.pointerToRawData;
            }
            return rva;
        };

        let exportDir = rvaToOffset(exportRva);
        let numberOfNames = dv.getUint32(exportDir + 24, true);
        let addressOfNames = rvaToOffset(dv.getUint32(exportDir + 32, true));
        let exports = [];
        for (let i = 0; i < numberOfNames; i++){
            let nameRva = dv.getUint32(addressOfNames + i*4, true);
            exports.push(this.readCString(bytes, rvaToOffset(nameRva)));
        }
        return {format: "PE", arch: arch, exports: exports, error: ""};
    },

    /**
     *  @method parseElfExports
     *  @description Linux ELF (.so) defined global/weak functions from .dynsym (or .symtab).
     */
    parseElfExports: function(buffer){
        let dv = new DataView(buffer);
        let bytes = new Uint8Array(buffer);
        let is64 = bytes[4] == 2;
        let le = bytes[5] == 1;
        let u16 = (o) => dv.getUint16(o, le);
        let u32 = (o) => dv.getUint32(o, le);
        let uN = (o) => is64 ? Number(dv.getBigUint64(o, le)) : dv.getUint32(o, le);

        let machine = u16(18);
        let archNames = {3: "x86 (32bit)", 62: "x86-64", 40: "ARM (32bit)", 183: "AArch64", 8: "MIPS", 243: "RISC-V"};
        let arch = archNames[machine] ? archNames[machine] : "machine " + machine;

        let shoff = is64 ? uN(0x28) : u32(0x20);
        let shentsize = u16(is64 ? 0x3A : 0x2E);
        let shnum = u16(is64 ? 0x3C : 0x30);
        if (shoff == 0 || shnum == 0) return {format: "ELF", arch: arch, exports: [], error: "ELF has no section headers (stripped?)"};

        let sections = [];
        for (let i = 0; i < shnum; i++){
            let s = shoff + i*shentsize;
            sections.push({
                type: u32(s + 4),
                offset: is64 ? uN(s + 24) : u32(s + 16),
                size: is64 ? uN(s + 32) : u32(s + 20),
                link: is64 ? u32(s + 40) : u32(s + 24),
                entsize: is64 ? uN(s + 56) : u32(s + 36)
            });
        }

        let symSection = sections.find((s) => s.type == 11);   //SHT_DYNSYM
        if (!symSection) symSection = sections.find((s) => s.type == 2);     //SHT_SYMTAB
        if (!symSection) return {format: "ELF", arch: arch, exports: [], error: "ELF has no symbol table"};
        let strSection = sections[symSection.link];

        let exports = [];
        let entsize = symSection.entsize ? symSection.entsize : (is64 ? 24 : 16);
        let count = Math.floor(symSection.size / entsize);
        for (let i = 1; i < count; i++){
            let e = symSection.offset + i*entsize;
            let nameOffset = u32(e);
            let info = is64 ? bytes[e + 4] : bytes[e + 12];
            let other = is64 ? bytes[e + 5] : bytes[e + 13];
            let shndx = is64 ? u16(e + 6) : u16(e + 14);
            let type = info & 0x0F;
            let bind = info >> 4;
            let visibility = other & 0x03;
            if (shndx == 0) continue;                       //undefined = imported symbol
            if (type != 2 && type != 10) continue;          //STT_FUNC, STT_GNU_IFUNC
            if (bind != 1 && bind != 2) continue;           //STB_GLOBAL, STB_WEAK
            if (visibility == 1 || visibility == 2) continue; //internal, hidden
            let name = this.readCString(bytes, strSection.offset + nameOffset);
            if (name) exports.push(name);
        }
        exports = Array.from(new Set(exports));
        return {format: "ELF", arch: arch, exports: exports, error: ""};
    },

    /**
     *  @method matchFunctionsToExports
     *  @description Finds exported symbol for every function: exact name, _name, stdcall decorated _name@N, C++ mangled (Itanium _Z, MSVC ?name@@).
     *  When library export list is empty symbol is the function name (header only mode).
     */
    matchFunctionsToExports: function(functions, exports){
        let exportSet = new Set(exports);
        functions.forEach((f) => {
            if (exports.length == 0){ f.symbol = f.name; return; }
            if (exportSet.has(f.name)){ f.symbol = f.name; return; }
            let candidates = [
                (e) => e == "_" + f.name,
                (e) => new RegExp("^_?" + f.name + "@\\d+$").test(e),
                (e) => e.startsWith("_Z" + f.name.length + f.name) || e.startsWith("__Z" + f.name.length + f.name),
                (e) => e.startsWith("?" + f.name + "@@")
            ];
            for (let test of candidates){
                let found = exports.find(test);
                if (found){ f.symbol = found; return; }
            }
            f.symbol = null;
        });
        return functions;
    },

    /*****************************************************************************************************************
     *  C HEADER PARSER
     *****************************************************************************************************************/

    /**
     *  @method parseHeader
     *  @param {string} text - C/C++ header file content
     *  @returns {Array} functions [{name, returnType, params, callingConvention, variadic, symbol}]
     */
    parseHeader: function(text){
        let typedefs = {};
        let functions = [];

        //1. line continuation, comments
        text = text.replace(/\\\r?\n/g, " ");
        text = text.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " ");

        //2. collect object like macros, remove preprocessor lines
        let macros = {};
        let lines = text.split(/\r?\n/);
        let codeLines = [];
        lines.forEach((line) => {
            let m = line.match(/^\s*#\s*define\s+([A-Za-z_]\w*)(?![\w(])\s*(.*)$/);
            if (m){
                macros[m[1]] = m[2].trim();
                return;
            }
            if (/^\s*#/.test(line)) return;
            codeLines.push(line);
        });
        text = codeLines.join("\n");

        //3. expand macros (only those which look like attributes, keywords or types, ie. #define MYLIB_API __declspec(dllexport))
        for (let pass = 0; pass < 4; pass++){
            let changed = false;
            text = text.replace(/\b[A-Za-z_]\w*\b/g, (word) => {
                if (Object.prototype.hasOwnProperty.call(macros, word) && !/^[-+]?[0-9.]/.test(macros[word]) && !/^["']/.test(macros[word])){
                    changed = true;
                    return " " + macros[word] + " ";
                }
                return word;
            });
            if (!changed) break;
        }

        //4. remove compiler attributes
        text = this.removeBalancedCall(text, "__declspec");
        text = this.removeBalancedCall(text, "__attribute__");
        text = this.removeBalancedCall(text, "__nonnull");
        text = this.removeBalancedCall(text, "alignas");
        text = text.replace(/\[\[[^\]]*\]\]/g, " ");
        text = text.replace(/\bthrow\s*\(\s*\)/g, " ");
        text = text.replace(/\b(__THROW|__wur|__nonnull|noexcept|__extension__|__restrict__|__restrict|restrict|__inline__|__inline|__forceinline|inline|static|extern(?!\s*"))\b/g, " ");

        //5. split top level statements, bodies of struct/enum/function are replaced by {}
        let statements = [];
        let current = "";
        let depth = 0;
        let transparentBlocks = 0;
        for (let i = 0; i < text.length; i++){
            let ch = text[i];
            if (ch == "{"){
                if (depth == 0){
                    let transparent = current.match(/(extern\s*"C\+*"|namespace(\s+[\w:]+)?)\s*$/);
                    if (transparent){
                        current = current.substring(0, current.length - transparent[0].length);
                        transparentBlocks++;
                        continue;
                    }
                    current += "{}";
                }
                depth++;
                continue;
            }
            if (ch == "}"){
                if (depth == 0){
                    if (transparentBlocks > 0) transparentBlocks--;
                    statements.push(current);
                    current = "";
                    continue;
                }
                depth--;
                if (depth == 0 && /\)\s*(const)?\s*\{\}$/.test(current.trim())){
                    //inline function definition, prototype is before body
                    statements.push(current);
                    current = "";
                }
                continue;
            }
            if (depth > 0) continue;
            if (ch == ";"){
                statements.push(current);
                current = "";
                continue;
            }
            current += ch;
        }

        //6. extern "C" single declaration
        statements = statements.map((s) => s.replace(/extern\s*"C\+*"/g, " ").replace(/\s+/g, " ").trim()).filter((s) => s.length > 0);

        //7. typedefs first (they can be used before in prototypes only rarely but order does not matter)
        statements.forEach((s) => {
            if (/^typedef\b/.test(s)) this.parseTypedef(s, typedefs);
        });

        //8. function prototypes
        let names = new Set();
        statements.forEach((s) => {
            if (/^(typedef|using|template|class|struct|enum|union|friend|return|namespace)\b/.test(s) && !/^(struct|enum|union)\s+\w+\s*\**\s*[\w\s\*]*\(/.test(s)) return;
            let funcObj = this.parsePrototype(s, typedefs);
            if (funcObj && !names.has(funcObj.name)){
                names.add(funcObj.name);
                functions.push(funcObj);
            }
        });

        return functions;
    },

    removeBalancedCall: function(text, keyword){
        let result = "";
        let index = 0;
        let re = new RegExp("\\b" + keyword + "\\s*\\(", "g");
        let m;
        while ((m = re.exec(text)) !== null){
            result += text.substring(index, m.index) + " ";
            let i = m.index + m[0].length;
            let depth = 1;
            while (i < text.length && depth > 0){
                if (text[i] == "(") depth++;
                else if (text[i] == ")") depth--;
                i++;
            }
            index = i;
            re.lastIndex = i;
        }
        return result + text.substring(index);
    },

    splitTopLevel: function(text, separator){
        let parts = [];
        let current = "";
        let depth = 0;
        for (let ch of text){
            if ("([<{".indexOf(ch) > -1) depth++;
            if (")]>}".indexOf(ch) > -1) depth--;
            if (ch == separator && depth == 0){
                parts.push(current);
                current = "";
            }else{
                current += ch;
            }
        }
        parts.push(current);
        return parts;
    },

    /**
     *  @method parseTypedef
     *  @description Stores typedef name -> type string, enums are int, function pointers are void*.
     */
    parseTypedef: function(statement, typedefs){
        let s = statement.replace(/^typedef\s+/, "");

        //function pointer typedef: ret (CALLCONV *name)(args)
        let fp = s.match(/\(\s*(?:\w+\s+)*\*\s*([A-Za-z_]\w*)\s*\)\s*\(/);
        if (fp){
            typedefs[fp[1]] = "void*";
            return;
        }

        let isEnum = /^enum\b/.test(s);
        s = s.replace(/^(struct|union|enum)\s+([A-Za-z_]\w*)?\s*\{\}/, (match, kind, tag) => kind + " " + (tag ? tag : "__anonymous"));

        let declarators = this.splitTopLevel(s, ",");
        let first = declarators[0].trim();
        let m = first.match(/^(.*?)([\*\s&]*)([A-Za-z_]\w*)\s*(\[[^\]]*\])?\s*$/);
        if (!m) return;
        let baseType = m[1].trim();
        if (baseType == "") return;
        let addDeclarator = (stars, name, array) => {
            let typeStr = isEnum ? "int" : baseType;
            typeStr += (stars ? stars.replace(/\s/g, "") : "") + (array ? "*" : "");
            if (typeStr.replace(/\s/g, "") != name) typedefs[name] = typeStr;
        };
        addDeclarator(m[2], m[3], m[4]);
        for (let i = 1; i < declarators.length; i++){
            let dm = declarators[i].trim().match(/^([\*\s&]*)([A-Za-z_]\w*)\s*(\[[^\]]*\])?$/);
            if (dm) addDeclarator(dm[1], dm[2], dm[3]);
        }
    },

    /**
     *  @method parsePrototype
     *  @param {string} statement - one top level declaration without ;
     *  @returns {Object|null}
     */
    parsePrototype: function(statement, typedefs){
        let s = statement.replace(/\{\}$/, "").trim();
        s = s.replace(/\)\s*const\s*$/, ")");
        if (!s.endsWith(")")) return null;

        //find matching ( for last )
        let depth = 0;
        let openIndex = -1;
        for (let i = s.length - 1; i >= 0; i--){
            if (s[i] == ")") depth++;
            else if (s[i] == "("){
                depth--;
                if (depth == 0){ openIndex = i; break; }
            }
        }
        if (openIndex <= 0) return null;
        let paramsText = s.substring(openIndex + 1, s.length - 1);
        let before = s.substring(0, openIndex).trim();
        let nm = before.match(/^(.*?)([A-Za-z_][\w:]*)$/);
        if (!nm) return null;
        let name = nm[2];
        let returnText = nm[1].trim();
        if (returnText == "" || /[(){}=]/.test(returnText) || name.indexOf("::") > -1 || name == "operator") return null;
        if (/^(if|while|for|switch|return|sizeof|defined)$/.test(name)) return null;

        //calling convention
        let callingConvention = "";
        if (/\b(__stdcall|_stdcall|WINAPI|APIENTRY|CALLBACK|PASCAL|WINAPIV_NOT|NTAPI)\b/.test(returnText)) callingConvention = "stdcall";
        if (/\b(__cdecl|_cdecl|WINAPIV|CDECL)\b/.test(returnText)) callingConvention = "cdecl";
        returnText = returnText.replace(/\b(__stdcall|_stdcall|WINAPI|APIENTRY|CALLBACK|PASCAL|NTAPI|__cdecl|_cdecl|WINAPIV|CDECL|__fastcall|__vectorcall|virtual|explicit|constexpr|EXPORT|DLLEXPORT|DLL_EXPORT|API)\b/g, " ").trim();
        if (returnText == "") return null;

        //parameters
        let params = [];
        let variadic = false;
        let paramParts = this.splitTopLevel(paramsText, ",").map((p) => p.trim()).filter((p) => p.length > 0);
        if (!(paramParts.length == 1 && paramParts[0] == "void")){
            for (let i = 0; i < paramParts.length; i++){
                if (paramParts[i] == "...") { variadic = true; continue; }
                let paramObj = this.parseParamDeclaration(paramParts[i], i, typedefs);
                if (!paramObj) return null;
                //unique names
                let baseName = paramObj.name;
                let counter = 1;
                while (params.some((p) => p.name == paramObj.name)) paramObj.name = baseName + "_" + (counter++);
                params.push(paramObj);
            }
        }

        let returnType = this.classifyCType(returnText, typedefs);
        if (returnType.unknownWords) return null;   //not a declaration (ie. macro call)

        return {
            name: name,
            symbol: name,
            callingConvention: callingConvention,
            variadic: variadic,
            returnType: returnType,
            params: params
        };
    },

    TYPE_WORDS: ["const", "volatile", "unsigned", "signed", "short", "long", "int", "char", "float", "double", "void", "bool", "_Bool", "struct", "enum", "union", "wchar_t"],

    /**
     *  @method parseParamDeclaration
     *  @param {string} text - ie. "const double* values", "int count", "char name[]", "int (*callback)(int)"
     *  @param {number} index - parameter index used for unnamed parameters
     *  @returns {Object|null} param object
     */
    parseParamDeclaration: function(text, index, typedefs){
        text = text.replace(/=.*$/, "").trim();     //C++ default value
        text = text.replace(/\b(_In_|_Out_|_Inout_|_In_opt_|_Out_opt_|_Inout_opt_|IN|OUT|OPTIONAL|_Outptr_|_In_z_|_Printf_format_string_)\b/g, " ");
        text = text.replace(/\b_(In|Out|Inout)_\w*\s*\([^)]*\)/g, " ");

        //function pointer parameter
        let fp = text.match(/\(\s*(?:\w+\s+)*\*\s*([A-Za-z_]\w*)?\s*\)\s*\(/);
        if (fp){
            return this.createParam(fp[1] ? fp[1] : "arg" + index, "void*", typedefs, text);
        }

        let arrayCount = (text.match(/\[[^\]]*\]/g) || []).length;
        text = text.replace(/\[[^\]]*\]/g, " ").trim();

        let tokens = text.replace(/([\*&])/g, " $1 ").split(/\s+/).filter((t) => t.length > 0);
        if (tokens.length == 0) return null;
        let name = "arg" + index;
        let lastToken = tokens[tokens.length - 1];
        let typeWordsBefore = tokens.slice(0, tokens.length - 1).filter((t) => t != "*" && t != "&" && t != "const" && t != "volatile");
        if (/^[A-Za-z_]\w*$/.test(lastToken) && this.TYPE_WORDS.indexOf(lastToken) == -1 && !this.BASE_TYPES[lastToken] && typeWordsBefore.length > 0 &&
            !(typeWordsBefore.length == 1 && /^(struct|enum|union)$/.test(typeWordsBefore[0]))){
            name = lastToken;
            tokens.pop();
        }
        let typeText = tokens.join(" ").replace(/\s+\*/g, "*").replace(/\s+&/g, "&");
        for (let i = 0; i < arrayCount; i++) typeText += "*";
        let paramObj = this.createParam(this.sanitizeIdentifier(name), typeText, typedefs, text);
        //declared as array (double values[]) -> pass as array by default
        if (arrayCount == 1 && paramObj.cls.ptr == 1 && this.getAllowedModes(paramObj.cls).indexOf("array") > -1) paramObj.mode = "array";
        return paramObj;
    },

    /**
     *  @method createParam
     *  @returns {{name, ctype, cls, mode, bufferSize}}
     */
    createParam: function(name, ctype, typedefs, declarationText){
        let cls = this.classifyCType(ctype, typedefs);
        return {
            name: name,
            ctype: ctype,
            declaration: declarationText ? declarationText : ctype + " " + name,
            cls: cls,
            mode: this.getDefaultMode(cls),
            bufferSize: 1024
        };
    },

    /**
     *  @method classifyCType
     *  @param {string} typeText - C type, ie. "const char*", "unsigned long", "MYHANDLE", "struct foo*"
     *  @param {Object} typedefs - typedef name -> type string
     *  @returns {{ctype, base, cpp, ctypes, category, ptr, constBase, isRef, unknownWords}}
     */
    classifyCType: function(typeText, typedefs, recursionLevel){
        recursionLevel = recursionLevel ? recursionLevel : 0;
        let tokens = String(typeText).replace(/([\*&])/g, " $1 ").split(/\s+/).filter((t) => t.length > 0);
        let ptr = 0;
        let isRef = false;
        let constBase = false;
        let words = [];
        let tagKind = "";
        tokens.forEach((t) => {
            if (t == "*") ptr++;
            else if (t == "&") isRef = true;
            else if (t == "const"){ if (ptr == 0) constBase = true; }
            else if (/^(volatile|register|__unaligned|__ptr32|__ptr64|__restrict|restrict|__restrict__|typename|signed)$/.test(t)){
                if (t == "signed") words.push("signed");
            }
            else if (/^(struct|enum|union|class)$/.test(t)) tagKind = t;
            else words.push(t.replace(/^std::/, ""));
        });

        let result = {ctype: String(typeText).trim(), base: "", cpp: "", ctypes: "", category: "", ptr: ptr, constBase: constBase, isRef: isRef, unknownWords: false};

        //canonical name for builtin type words
        let builtinWords = words.filter((w) => ["unsigned", "signed", "short", "long", "int", "char", "float", "double", "void", "bool", "_Bool", "wchar_t"].indexOf(w) > -1);
        if (builtinWords.length == words.length && words.length > 0 && tagKind == ""){
            let isUnsigned = words.indexOf("unsigned") > -1;
            let isSigned = words.indexOf("signed") > -1;
            let longCount = words.filter((w) => w == "long").length;
            let base = "";
            if (words.indexOf("char") > -1) base = isUnsigned ? "unsigned char" : (isSigned ? "signed char" : "char");
            else if (words.indexOf("short") > -1) base = isUnsigned ? "unsigned short" : "short";
            else if (words.indexOf("double") > -1) base = longCount > 0 ? "long double" : "double";
            else if (words.indexOf("float") > -1) base = "float";
            else if (words.indexOf("void") > -1) base = "void";
            else if (words.indexOf("bool") > -1 || words.indexOf("_Bool") > -1) base = "bool";
            else if (words.indexOf("wchar_t") > -1) base = "wchar_t";
            else if (longCount >= 2) base = isUnsigned ? "unsigned long long" : "long long";
            else if (longCount == 1) base = isUnsigned ? "unsigned long" : "long";
            else base = isUnsigned ? "unsigned int" : "int";
            return $.extend(result, {base: base}, this.BASE_TYPES[base]);
        }

        if (words.length == 1 && tagKind == ""){
            let word = words[0];
            if (this.BASE_TYPES[word]) return $.extend(result, {base: word}, this.BASE_TYPES[word]);
            if (word == "string") return $.extend(result, {base: "std::string", cpp: "std::string", ctypes: "ctypes.c_char_p", category: "cppString"});

            //typedef resolution
            let typedefValue = (typedefs && Object.prototype.hasOwnProperty.call(typedefs, word)) ? typedefs[word] : this.KNOWN_TYPEDEFS[word];
            if (typedefValue !== undefined && recursionLevel < 10){
                let resolved = this.classifyCType(typedefValue, typedefs, recursionLevel + 1);
                resolved.ctype = result.ctype;
                resolved.ptr += ptr;
                resolved.constBase = resolved.constBase || (constBase && resolved.ptr == ptr);
                resolved.isRef = resolved.isRef || isRef;
                return resolved;
            }
        }

        //struct/enum/union or unknown typedef name
        if (tagKind == "enum") return $.extend(result, {base: "int", cpp: "int", ctypes: "ctypes.c_int", category: "int"});
        if (words.length > 1 && tagKind == "") result.unknownWords = true;
        return $.extend(result, {base: (tagKind ? tagKind + " " : "") + words.join(" "), cpp: "void*", ctypes: "ctypes.c_void_p", category: "struct"});
    },

    getDefaultMode: function(cls){
        if (cls.ptr == 0 && !cls.isRef){
            if (cls.category == "struct") return "unsupported";
            return "value";
        }
        if (cls.isRef && cls.ptr == 0){
            return (cls.category == "struct") ? "unsupported" : "pointer";
        }
        if (cls.ptr == 1){
            if (cls.category == "char") return cls.constBase ? "string" : "stringBuffer";
            if (cls.category == "wchar") return cls.constBase ? "wstring" : "handle";
            if (cls.category == "void" || cls.category == "struct") return "handle";
            return cls.constBase ? "array" : "pointer";
        }
        return "handle";
    },

    getAllowedModes: function(cls){
        if (cls.ptr == 0 && !cls.isRef) return cls.category == "struct" ? ["unsupported"] : ["value"];
        if (cls.isRef && cls.ptr == 0) return ["pointer"];
        if (cls.ptr == 1){
            if (cls.category == "char") return ["string", "stringBuffer", "array", "pointer", "handle"];
            if (cls.category == "wchar") return ["wstring", "handle"];
            if (cls.category == "void" || cls.category == "struct") return ["handle"];
            return ["pointer", "array", "handle"];
        }
        return ["handle"];
    },

    /**
     *  @method getParamPortInfo
     *  @returns {{datatype: string, hasOutput: boolean, isSupported: boolean}}
     */
    getParamPortInfo: function(param){
        let cpp = param.cls.cpp;
        let modeCategory = (param.cls.category == "char" && (param.mode == "array" || param.mode == "pointer")) ? "char" : param.cls.category;
        switch(param.mode){
            case "value":        return {datatype: cpp, hasOutput: false, isSupported: true};
            case "pointer":      return {datatype: cpp, hasOutput: !param.cls.constBase, isSupported: true};
            case "array":        return {datatype: `vector<${cpp}>`, hasOutput: !param.cls.constBase, isSupported: modeCategory != "struct"};
            case "string":       return {datatype: "string", hasOutput: false, isSupported: true};
            case "wstring":      return {datatype: "string", hasOutput: false, isSupported: true};
            case "stringBuffer": return {datatype: "string", hasOutput: true, isSupported: true};
            case "handle":       return {datatype: "void*", hasOutput: false, isSupported: true};
        }
        return {datatype: "undefined", hasOutput: false, isSupported: false};
    },

    getReturnPortInfo: function(cls){
        if (cls.ptr == 0 && !cls.isRef){
            if (cls.category == "void") return {hasOutput: false, mode: "void", datatype: "", isSupported: true};
            if (cls.category == "struct") return {hasOutput: true, mode: "unsupported", datatype: "undefined", isSupported: false};
            return {hasOutput: true, mode: "value", datatype: cls.cpp, isSupported: true};
        }
        if (cls.ptr == 1 && cls.category == "char") return {hasOutput: true, mode: "string", datatype: "string", isSupported: true};
        return {hasOutput: true, mode: "handle", datatype: "void*", isSupported: true};
    },

    getUnsupportedReason: function(funcObj){
        if (funcObj.variadic) return "variadic functions (...) are not supported";
        let returnInfo = this.getReturnPortInfo(funcObj.returnType);
        if (!returnInfo.isSupported) return `struct return type "${funcObj.returnType.ctype}" passed by value is not supported`;
        for (let p of funcObj.params){
            if (!this.getParamPortInfo(p).isSupported) return `parameter "${p.name}" of type "${p.ctype}" passed by value is not supported (struct)`;
        }
        return "";
    },

    getTypeDisplayText: function(cls){
        return cls.ctype;
    },

    getParamDisplayType: function(param){
        let text = param.ctype;
        let modeShort = {"pointer": "ptr", "array": "array", "stringBuffer": "buffer", "handle": "handle"};
        if (param.mode != this.getDefaultMode(param.cls) || param.mode == "array" || param.mode == "stringBuffer"){
            if (modeShort[param.mode]) text += ` [${modeShort[param.mode]}]`;
        }
        return text;
    },

    getPrototypeText: function(funcObj){
        let params = funcObj.params.map((p) => `${p.ctype} ${p.name}`);
        if (funcObj.variadic) params.push("...");
        let cc = funcObj.callingConvention == "stdcall" ? "__stdcall " : "";
        return `${funcObj.returnType.ctype} ${cc}${funcObj.name}(${params.length > 0 ? params.join(", ") : "void"})`;
    },

    /*****************************************************************************************************************
     *  C++ / PYTHON TYPES FOR CALL
     *****************************************************************************************************************/

    getCppFunctionArgType: function(param){
        let cpp = param.cls.cpp;
        let constStr = param.cls.constBase ? "const " : "";
        switch(param.mode){
            case "value":        return cpp;
            case "pointer":      return param.cls.isRef ? `${constStr}${cpp}&` : `${constStr}${cpp}*`;
            case "array":        return `${constStr}${cpp}*`;
            case "string":       return "const char*";
            case "wstring":      return "const wchar_t*";
            case "stringBuffer": return "char*";
        }
        return "void*";
    },

    getCppFunctionReturnType: function(cls){
        let info = this.getReturnPortInfo(cls);
        if (info.mode == "void") return "void";
        if (info.mode == "string") return "const char*";
        if (info.mode == "handle") return "void*";
        return cls.cpp;
    },

    getPythonArgType: function(param){
        let ct = param.cls.ctypes;
        switch(param.mode){
            case "value":        return param.cls.category == "char" ? "ctypes.c_byte" : ct;
            case "pointer":      return `ctypes.POINTER(${ct})`;
            case "array":        return `ctypes.POINTER(${ct})`;
            case "string":       return "ctypes.c_char_p";
            case "wstring":      return "ctypes.c_wchar_p";
            case "stringBuffer": return "ctypes.c_char_p";
        }
        return "ctypes.c_void_p";
    },

    getPythonReturnType: function(cls){
        let info = this.getReturnPortInfo(cls);
        if (info.mode == "void") return "None";
        if (info.mode == "string") return "ctypes.c_char_p";
        if (info.mode == "handle") return "ctypes.c_void_p";
        if (cls.category == "char") return "ctypes.c_byte";
        return cls.ctypes;
    },

    getPythonDefaultValue: function(cls){
        if (cls.category == "float") return "0.0";
        if (cls.category == "bool") return "False";
        if (cls.category == "char" && cls.ptr == 0) return "0";
        if (cls.category == "wchar" && cls.ptr == 0) return '"\\0"';
        return "0";
    },

    CPP_HELPER_CODE:
        "/* GraphLang InvokeNode helper, loads shared library at runtime and returns function address */\n" +
        "#ifndef GRAPHLANG_INVOKE_NODE_HELPER\n" +
        "#define GRAPHLANG_INVOKE_NODE_HELPER\n" +
        "#ifdef _WIN32\n" +
        "#define GRAPHLANG_INVOKE_CDECL __cdecl\n" +
        "#define GRAPHLANG_INVOKE_STDCALL __stdcall\n" +
        "#else\n" +
        "#define GRAPHLANG_INVOKE_CDECL\n" +
        "#define GRAPHLANG_INVOKE_STDCALL\n" +
        "#endif\n" +
        "static void* GraphLang_InvokeNode_getSymbol(const char* libraryPath, const char* symbolName){\n" +
        "#ifdef _WIN32\n" +
        "    HMODULE libraryHandle = LoadLibraryA(libraryPath);\n" +
        "    if (libraryHandle == NULL){\n" +
        "        fprintf(stderr, \"InvokeNode: cannot load library %s (error %lu)\\n\", libraryPath, (unsigned long)GetLastError());\n" +
        "        return NULL;\n" +
        "    }\n" +
        "    void* symbolPtr = (void*)GetProcAddress(libraryHandle, symbolName);\n" +
        "    if (symbolPtr == NULL) fprintf(stderr, \"InvokeNode: function %s not found in %s\\n\", symbolName, libraryPath);\n" +
        "#else\n" +
        "    void* libraryHandle = dlopen(libraryPath, RTLD_NOW);\n" +
        "    if (libraryHandle == NULL){\n" +
        "        fprintf(stderr, \"InvokeNode: cannot load library %s (%s)\\n\", libraryPath, dlerror());\n" +
        "        return NULL;\n" +
        "    }\n" +
        "    void* symbolPtr = dlsym(libraryHandle, symbolName);\n" +
        "    if (symbolPtr == NULL) fprintf(stderr, \"InvokeNode: function %s not found in %s\\n\", symbolName, libraryPath);\n" +
        "#endif\n" +
        "    return symbolPtr;\n" +
        "}\n" +
        "#endif\n",

    PYTHON_HELPER_CODE:
        "# GraphLang InvokeNode helper, loads shared library once and returns function\n" +
        "_graphlang_invoke_libraries = {}\n" +
        "def graphlang_invoke_get_function(library_path, symbol_name, stdcall=False):\n" +
        "    key = (library_path, stdcall)\n" +
        "    if key not in _graphlang_invoke_libraries:\n" +
        "        if stdcall and hasattr(ctypes, \"WinDLL\"):\n" +
        "            _graphlang_invoke_libraries[key] = ctypes.WinDLL(library_path)\n" +
        "        else:\n" +
        "            _graphlang_invoke_libraries[key] = ctypes.CDLL(library_path)\n" +
        "    return getattr(_graphlang_invoke_libraries[key], symbol_name)\n"
};
