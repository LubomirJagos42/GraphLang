/**
 * @class
 * @author Lubomir Jagos
 * @description General object to translate schematic to code
 */
class TranslateToCppCode_2_TranslatorObject {

    translatorCanvasObj = null;

    //auxiliary ArrayList store declaration of some variables or something during translation process
    translateToCppCodeFunctionsArray = new draw2d.util.ArrayList();

    translateToCppCodeImportArray = new draw2d.util.ArrayList();
    translateToCppCodeLibrariesList = new draw2d.util.ArrayList();              //additional CPP libraries which must be provided to linker
    translateToCppCodeTypeDefinitionArray = new draw2d.util.ArrayList();
    translateToCppCodeSubnodeArray = new draw2d.util.ArrayList();
    translateToCppCodeSubnodeInputTerminalsDefaultValuesArray = new draw2d.util.ArrayList();
    translateSubnodeCanvasArray = new draw2d.util.ArrayList();

    typeDefinitionUsedList = new draw2d.util.ArrayList();
    typeDefinitionNeededList = new draw2d.util.ArrayList();
    translateClusterTypeDefinitionCanvasArray = new draw2d.util.ArrayList();
    translateClusterTypeDefinitionItems = [];          //this stores array[custer_datatype_name] = map of item labels: datatype

    translateToCppCodeAdditionalId = new draw2d.util.ArrayList();
    translateToCppCodeAdditionalIdNoHyphen = new draw2d.util.ArrayList();

    translateToCppCodeErrorList = new draw2d.util.ArrayList();
    translateToCppCodeBreakpointList = new draw2d.util.ArrayList();
    translateToCppCodeWatchList = new draw2d.util.ArrayList();

    /**
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @description Line offset used to find breakpoint, watch during debugging.
     * @type {number}
     */
    GLOBAL_CODE_LINE_OFFSET = 0;
    /**
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @description Auxiliary line offset used to find breakpoint, watch during debugging.
     * @type {number}
     */
    GLOBAL_CODE_LINE_OFFSET_BEFORE_SUBNODES = 0;
    /**
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @description Object reference returned when asked this API which line generates specific code line.
     * @type {number}
     */
    GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = null;

    constructor(paramsObj) {
        if (Object.keys(paramsObj).includes(paramsObj.canvasObj) && typeof paramsObj.canvasObj === "object") this.translatorCanvasObj = paramsObj.canvasObj;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @param {Object} - canvasObj
     */
    setCanvas = (canvasObj) => {
        this.translatorCanvasObj = canvasObj;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @returns {number} line offset from internal class instance variable
     */
    getCurrentTranslateLineOffset = () => {
        return this.GLOBAL_CODE_LINE_OFFSET;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @returns {draw2d.util.ArrayList}
     */
    getBreakpointList = () => {
        return this.translateToCppCodeBreakpointList;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @returns {draw2d.util.ArrayList}
     */
    getErrorList = () => {
        return this.translateToCppCodeErrorList;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @returns {draw2d.util.ArrayList}
     */
    getWatchList = () => {
        return this.translateToCppCodeWatchList;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @returns {draw2d.util.ArrayList}
     */
    getLibrariesList = () => {
        return this.translateToCppCodeLibrariesList;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @returns {string} C++ includes string code block
     */
    getCppCodeImport = () => {
        var cCode = "";
        this.translateToCppCodeImportArray.unique();                               //remove duplicities
        this.translateToCppCodeImportArray.each(function (itemIndex, itemObj) {
            cCode += itemObj + "\n";
        });
        return cCode;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @returns {string}
     */
    getCppCodeTypeDefinition = () => {
        var cCode = "";
        this.translateToCppCodeTypeDefinitionArray.unique();                               //remove duplicities
        this.translateToCppCodeTypeDefinitionArray.each(function (itemIndex, itemObj) {
            cCode += itemObj + "\n";
        });
        return cCode;
    }

    /**
     * @method
     * @description Init buffers which collects information about current diagram which is translated.
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     */
    initTranslateToCppBuffers = () => {
        if (GraphLang.Utils.FlatBuffers) GraphLang.Utils.FlatBuffers.resetSchemas();   //FlatBuffers schemas used by nodes are registered again during translation
        this.translateToCppCodeImportArray.clear();          //import statements
        this.translateToCppCodeTypeDefinitionArray.clear();
        this.translateToCppCodeFunctionsArray.clear();       //translated subnodes functions bodies
        this.translateToCppCodeSubnodeArray.clear();         //already translated subnodes function names
        this.translateSubnodeCanvasArray.clear();
        this.typeDefinitionUsedList.clear();
        this.typeDefinitionNeededList.clear();
        this.translateClusterTypeDefinitionCanvasArray.clear();
        this.translateClusterTypeDefinitionItems = [];
        this.translateToCppCodeAdditionalId.clear();
        this.translateToCppCodeAdditionalIdNoHyphen.clear();
        this.translateToCppCodeErrorList.clear();
        this.translateToCppCodeBreakpointList.clear();
        this.translateToCppCodeWatchList.clear();
        this.translateToCppCodeLibrariesList.clear();
        this.translateToCppCodeSubnodeInputTerminalsDefaultValuesArray.clear();
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @description Wrapper around internal code generate method, this is here to have general function with general name as interface to outside code
     * @param canvas
     * @param showCode
     * @param codeTemplate
     * @returns {string} Class instance method wrapper over to code translate method.
     */
    getCode = (canvas, showCode = true, codeTemplate = "desktop") => {
        return this.getCppCode(canvas, showCode, codeTemplate);
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @param canvas
     * @param showCode
     * @param codeTemplate
     * @param lineNumberToFind
     * @returns {string} C++ code as string
     */
    getCppCode = (canvas, showCode = true, codeTemplate = "", lineNumberToFind = null) => {
        let cCode = "";

        if (codeTemplate === "desktop"){
            cCode = this.getCppCodeUsingTemplate_desktop(canvas, showCode, this.translateCanvasToCppCode, lineNumberToFind);
        }else if (codeTemplate === "embedded"){
            cCode = this.getCppCodeUsingTemplate_embedded(canvas, showCode, this.translateCanvasToCppCode, lineNumberToFind);
        }else if (codeTemplate === "webassembly"){
            cCode = this.getCppCodeUsingTemplate_webassembly(canvas, showCode, this.translateCanvasToCppCode, lineNumberToFind);
        }else{
            //BY DEFAULT USE DESKTOP CODE TEMPLATE
            cCode = this.getCppCodeUsingTemplate_desktop(canvas, showCode, this.translateCanvasToCppCode, lineNumberToFind);
        }

        return cCode;
    }

    /**
     * @method translateCanvasToCode
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @param {Object} funcParams - object with input parameters
     * @returns {string} C/C++ code as string
     * @description General named wrapper function for translateCanvasToCppCode().
     */
    translateCanvasToCode = (funcParams) => {
        return this.translateCanvasToCppCode(funcParams);
    }

    /**
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @method translateCanvasToCppCode
     * @param {Object}        funcParam - object with input parameters
     * @param {draw2d.Canvas} funcParam.canvas - schematic which will be serialized to JSON
     * @param {boolean}       funcParam.translateTerminalsDeclaration - if set to false input/output terminals for outside world declaration are not written in C/C++, this is for translate subnodes
     * @param {string}        funcParam.nodeName - name of current node which schematic is being translated into code, this is set when subnode diagram is translated into code
     * @param {Object[]}      funcParam.compileErrorLines - array of error lines which should be searched during translation process
     * @param {number}        funcParam.codeLinesOffset - number of lines which are generated before, this is to got right line number when searching for error line
     * @returns {string} C/C++ code as string
     * @description Copy diagram as C/C++ code into clipboard, uses inside translateToCppCode2() function.
     */
    translateCanvasToCppCode = (funcParams) =>{
        //extract input params from input object
        let canvas = Object.hasOwn(funcParams, "canvas") ? funcParams.canvas : null;
        let translateTerminalsDeclaration = Object.hasOwn(funcParams, "translateTerminalsDeclaration") ? funcParams.translateTerminalsDeclaration : true;
        let nodeName = Object.hasOwn(funcParams, "nodeName") ? funcParams.nodeName : "";

        let codeLinesOffset = Object.hasOwn(funcParams, "codeLinesOffset") ? funcParams.codeLinesOffset : 0;
        let compileErrorLines = Object.hasOwn(funcParams, "compileErrorLines") ? funcParams.compileErrorLines : null;

        let lineNumberToFind = Object.hasOwn(funcParams, "lineNumberToFind") ? funcParams.lineNumberToFind : null;

        //check canvas variable, if not defined use main canvas
        if (canvas === null){
            let warningMessage = "Canvas not defined in call translateCanvasToCppCode(), default main canvas will be used!";
            alert(warningMessage);
            console.warn(warningMessage);
            canvas = this.translatorCanvasObj;
        }

        let translatorObj = this;
        let cCode = "";

        //TO BE SURE RECALCULATE NODES OWNERSHIP BY loopsRecalculateAbroadFigures
        GraphLang.Utils.loopsRecalculateAbroadFigures(canvas);

        //THIS ADAPT PORT DATATYPES SAME AS CONNECTED Wires
        //this can cause some problems because it's not bullet proof function, beacuse it's running statically, need to rewrite it more adaptive but when clicked at least 3 times it's OK
        GraphLang.Utils.setWiresColorByPorts(canvas);

        /*********************************************************************************************************
         *  PORT INITIALIZATION
         *      - added by LuboJ. this CAN CAUSE SOME ERRORS IT WASN'T HERE UNTIL RECENTLY when I saw that there
         *      is not port initialization and execution order done in this task.
         */
        GraphLang.Utils.initAllPortToDefault(canvas);

        /*********************************************************************************************************
         *  Calculate execution order of nodes, if there are "loops" created in diagram it can happen that nodes
         *  will not have execution order
         *      - TODO: after execution order check if there are nodes without execution order and therefore this needs to be resolved by user
         */
        GraphLang.Utils.executionOrder(canvas);

        //TODO: here must be check if all nodes at canvas have execution order!!!
        //      - case for multilayered case structure to exclude execution order of its layers must be done better or more universal not just exclude them based on their name
        let haveAllNodesExecutionOrder = true;
        let _this = this;
        canvas.getFigures().each(function(figureIndex, figureObj){

            /*
             *  condition to detect if all figures have executionOrder set
             *      - ignore multilayered direct layer children
             */
            if (
                figureObj.getUserData() && figureObj.getUserData().executionOrder && figureObj.getUserData().executionOrder <= 0
                && figureObj.NAME !== 'GraphLang.Shapes.Basic.Jailhouse'
            ){
                haveAllNodesExecutionOrder = false;

                _this.translateToCppCodeErrorList.add({
                    canvasOwnerName: '',
                    figureName: figureObj.NAME,
                    figureId: figureObj.getId(),
                    portName: portObj.getName(),
                    type: GraphLang.Utils.ErrorList.NO_EXECUTION_ORDER,
                    message: `${figureObj.NAME} has no execution order`
                });
                console.warn(_this.translateToCppCodeErrorList.last());
            }
        });
        if (haveAllNodesExecutionOrder === false){
            let errorMessage =`Cannot calculate execution order for some nodes, there could be loops in diagram, need to be resolved!`;
            console.error(errorMessage);
            alert(errorMessage);
        }

        /*********************************************************************************************************
         *  WIRES DECLARATION
         *
         *  globals at level of canvas
         *  ERROR:
         *    - THERE IS NOT VALUE ASSIGNEMENT WHEN WIRE IS CONNECTED TO CONSTANT
         *********************************************************************************************************/

            //FIRST get all top figures (they have no composite set) and then get their input ports and connections connected to them
            //	tunnels doesn't have assigned it's loop as its parent, so iterating over tunnels is done when loop is detected, then if it
            //	has no composite (what means it's most top structure on canvas) it's iterating over it's children and detecting left tunnels
            //
        let allConnections = new draw2d.util.ArrayList();
        canvas.getLines().each(function(lineIndex, lineObj){
            let sourceDatatype = "";

            //here it's looking just for figures skipping loops and tunnels
            if (lineObj.NAME.toLowerCase().search('connection') > -1 &&
                lineObj.getSource().getParent().NAME.toLowerCase().search('tunnel') == -1 &&
                lineObj.getSource().getParent().getComposite() == null &&
                lineObj.getSource().getName() != "iterationTerminalOutput"        //this is not to generate wire declaration for FOR LOOP iterator indexer, getName() return port name not class nae different than NAME
            ){
                var isWireOnTopCanvas = true;

                /*
                 *    This is test if wire is connected to unbundler where its structure is:
                 *        UnbundlerNode > VerticalLayout > Label > OutputPort
                 *    then getParent() is little more complicated due there is element nesting, but there is on output port function getTopParentNode()
                 *    which is my special function which return top figure obj reference to simplify this
                 */
                try{
                    if (
                        lineObj.getSource().getTopParentNode &&
                        lineObj.getSource().getTopParentNode().getComposite() != null
                    ){
                        isWireOnTopCanvas = false;
                    }
                }catch(e){
                    //do nothing
                }

                /*
                 *    If source has getDatatype() function use it, otherwise look for userData variable
                 */
                if (lineObj.getSource().getDatatype) {
                    sourceDatatype = lineObj.getSource().getDatatype();
                }
                else if (lineObj.getSource().getParent().getConnectedCluster){
                    //this is case when wires are connected to bundlers, unbundlers and so
                    sourceDatatype = lineObj.getSource().getParent().getConnectedCluster().getDatatype();
                }
                else{
                    sourceDatatype = lineObj.getSource().getUserData().datatype;
                }

                /*
                 *    when flag isWireOnTopCanvas is still true write wire declaration, otherwise do nothing and continue for next wire
                 */
                if (isWireOnTopCanvas){
                    cCode += sourceDatatype + " " + lineObj.getVariableName() + ";\n";
                    GraphLang.Utils.errorLinesObjectAssignSourceCanvasObject({
                        inputStr: cCode,
                        startLine: 0,
                        errorLines: compileErrorLines,
                        lineOffset: codeLinesOffset,
                        errorSourceObj: lineObj
                    });

                    //if searching for object which generates line try it here for wires
                    if (lineNumberToFind !== null && translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null){
                        //TODO: This will need to be corrected that +1
                        if (GraphLang.Utils.getLineCount(cCode) >= lineNumberToFind+1) translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = lineObj;
                    }
                }
            }

            /*
             *  for tunnel it's different little, IMPORTANT are just RIGHT TUNNELs because then wire is outside structure,
             *  in case if source is LEFT TUNNEL we are sure that wire is laying inside some structure
             */
            if (lineObj.NAME.toLowerCase().search('connection') > -1 &&
                lineObj.getSource().getParent().NAME.toLowerCase().search('righttunnel') > -1 &&
                GraphLang.Utils.isRightTunnelWireOnTopLevel(lineObj)
            ){
                sourceDatatype = lineObj.getSource().getParent().getDatatype();
                cCode += sourceDatatype + " " + lineObj.getVariableName() + ";\n";
                GraphLang.Utils.errorLinesObjectAssignSourceCanvasObject({
                    inputStr: cCode,
                    startLine: 0,
                    errorLines: compileErrorLines,
                    lineOffset: codeLinesOffset,
                    errorSourceObj: lineObj
                });

                //if searching for object which generates line try it here for wires
                if (lineNumberToFind !== null && translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null){
                    if (GraphLang.Utils.getLineCount(cCode) >= lineNumberToFind) translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = lineObj;
                }
            }

            /*
             *  Add wire ID into list of all IDs
             */
            translatorObj.translateToCppCodeAdditionalId.add(lineObj.getId());
            translatorObj.translateToCppCodeAdditionalIdNoHyphen.add(lineObj.getId().replaceAll('-', ''));  //wires will have replaced '-' to '_', but just to be sure put here also their ID without minus sign
        });

        /****************************************************************
         *  NODES TRANSLATING
         *  Going through diagram and translate each graphical node into its text representation.
         ****************************************************************/

        //obtain list of top level figures, their getComposite() returns null
        let allNodes = new draw2d.util.ArrayList()
        canvas.getFigures().each(function(figureIndex, figureObj){
            if (figureObj.getComposite() == null &&
                figureObj.NAME.toLowerCase().search('tunnel') == -1
            ){
                allNodes.push(figureObj);
            }
        });

        /*
         *    Translate nodes based on their execution order
         *      - looks into all nodes on canvas and found highest execution order
         */
        let HIGHEST_STEP_NUMBER = 0;
        canvas.getFigures().each(function(figureIndex, figureObj){
            if (figureObj.getUserData() && figureObj.getUserData().executionOrder && figureObj.getUserData().executionOrder > HIGHEST_STEP_NUMBER){
                HIGHEST_STEP_NUMBER = figureObj.getUserData().executionOrder;
            }
        });

        for (var actualStep = 0; actualStep <= HIGHEST_STEP_NUMBER; actualStep++){
            /*
             *    First translate feedback nodes as they have higher priority than nodes.
             */
            allNodes.each(function(nodeIndex, nodeObj){
                if (nodeObj.getUserData() !== undefined &&
                    nodeObj.getUserData().executionOrder == actualStep &&
                    nodeObj.NAME.toLowerCase().search("feedbacknode") > -1
                ){
                    if (nodeObj.translateToCppCode){
                        let lineCountBefore = GraphLang.Utils.getLineCount(cCode);
                        cCode += nodeObj.translateToCppCode();
                        GraphLang.Utils.errorLinesObjectAssignSourceCanvasObject({
                            inputStr: cCode,
                            startLine: lineCountBefore,
                            errorLines: compileErrorLines,
                            lineOffset: codeLinesOffset,
                            errorSourceObj: nodeObj
                        });

                        //if searching for object which generates line try it here for wires
                        if (lineNumberToFind !== null && translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null){
                            if (lineCountBefore >= lineNumberToFind) translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = nodeObj;
                        }
                    }
                }
            });

            /*
             *  Translate nodes normally.
             */
            allNodes.each(function(nodeIndex, nodeObj){
                if (nodeObj.getUserData() !== undefined &&
                    nodeObj.getUserData().executionOrder == actualStep &&
                    nodeObj.NAME.toLowerCase().search("feedbacknode") == -1
                ){
                    /*
                     *  Add wire ID into list of all IDs
                     */
                    translatorObj.translateToCppCodeAdditionalId.add(nodeObj.getId());
                    translatorObj.translateToCppCodeAdditionalIdNoHyphen.add(nodeObj.getId().replaceAll('-', ''));

                    /*
                     *  Collecting libraries list for compiler which needs to be later embedded from DB or external
                     */
                    if (nodeObj.translateToCppCodeLibraries){
                        if (typeof nodeObj.translateToCppCodeLibraries() === "string"){
                            translatorObj.translateToCppCodeLibrariesList.push(nodeObj.translateToCppCodeLibraries());
                        }
                        if (nodeObj.translateToCppCodeLibraries().each){
                            nodeObj.translateToCppCodeLibraries().each(function(strIndex, strObj){
                                if (typeof strObj === "string") translatorObj.translateToCppCodeLibrariesList.push(strObj);
                            });
                        }
                        if(Array.isArray(nodeObj.translateToCppCodeLibraries())){
                            for (let strObj of nodeObj.translateToCppCodeLibraries()){
                                translatorObj.translateToCppCodeLibrariesList.push(strObj);
                            }
                        }
                    }

                    /*
                     *    Getting import statements
                     */
                    if (nodeObj.translateToCppCodeImport){
                        if (typeof nodeObj.translateToCppCodeImport() === "string"){
                            translatorObj.translateToCppCodeImportArray.push(nodeObj.translateToCppCodeImport());
                        }
                        if (nodeObj.translateToCppCodeImport().each){
                            nodeObj.translateToCppCodeImport().each(function(strIndex, strObj){
                                if (typeof strObj === "string") translatorObj.translateToCppCodeImportArray.push(strObj);
                            });
                        }
                        if(Array.isArray(nodeObj.translateToCppCodeImport())){
                            for (let strObj of nodeObj.translateToCppCodeImport()){
                                //if (typeof strObj === "string") translatorObj.translateToCppCodeImportArray.push(strObj);
                                translatorObj.translateToCppCodeImportArray.push(strObj);
                            }
                        }
                    }

                    /*
                     *    Getting TYPE DEFINITION, ie. for clusters
                     *      typeDefinitionUsedList   - stores already translated type definition nodes ie. cluster used in project
                     *      typeDefinitionNeededList - stores typedefinition needed to be additionaly added due they are not used in project and need to be scanned from files
                     *
                     */
                    if (nodeObj.translateToCppCodeTypeDefinition){
                        translatorObj.translateToCppCodeTypeDefinitionArray.push(nodeObj.translateToCppCodeTypeDefinition({translatorObj: translatorObj}));

                        if (
                            (nodeObj.getDatatype && nodeObj.getDatatype().startsWith("clusterDatatype_")) ||
                            (nodeObj.userData && nodeObj.userData.isCluster === true)
                        ){
                            translatorObj.typeDefinitionUsedList.push(`${nodeName} -> ${nodeObj.getNodeLabelText()}`);
                        }
                    }
                    if (
                        (
                          (nodeObj.NAME.toLowerCase().search("constantnode") > -1 && nodeObj.getDatatype().toLowerCase().startsWith("clusterDatatype_")) ||
                          nodeObj.NAME.toLowerCase().search("pointerdatatypenode") > -1 ||
                          (nodeObj.userData && nodeObj.userData.isClusterRef === true) ||
                          (typeof nodeObj.getDatatype === "function" && nodeObj.getDatatype().toLowerCase().search("clusterdatatype") > -1)
                        ) && typeof nodeObj.getNodeLabelText === "function" && translatorObj.typeDefinitionUsedList.contains(`${nodeName} -> ${nodeObj.getNodeLabelText()}`) === false
                    ){
                        let nodeSchematicParentClassName = "";
                        let nodeDatatypeDefinitionLabelText = "";

                        if (typeof nodeObj.getSourceFigureId === "function"){
                            /*
                             *  this case is now used for cluster struct nodes, which have defined getSourceFigureId(), search for cluster node across whole project
                             */
                            let searchClusterId = nodeObj.getSourceFigureId();
                            let nodeInfo = GraphLang.Utils.getObjectInProjectFromJSON({id: searchClusterId}).first();
                            let nodeJSONInfo = GraphLang.Utils.getObjectInProjectFromJSONById(searchClusterId);

                            nodeSchematicParentClassName = nodeInfo.parentNodeName;
                            nodeDatatypeDefinitionLabelText = nodeJSONInfo.userData.nodeLabel;

                            translatorObj.typeDefinitionNeededList.push(`${nodeSchematicParentClassName} -> ${nodeDatatypeDefinitionLabelText}`);
                        }else{
                            /*
                             *  nodeName -> current node class name, used when subnode is translated
                             */
                            translatorObj.typeDefinitionNeededList.push(`${nodeName} -> ${nodeObj.getNodeLabelText()}`);
                        }
                    }


                    /*************************************************************************************************************************************************
                     *  TRANSCRIPT NODES WITH DIAGRAM INSIDE (user created blocks which has no C/C++ method to transcript but are composed from other GraphLang nodes)
                     */

                    /*
                     *  Translate canvas most top nodes with diagram inside into separate function
                     */
                    if (!translatorObj.translateToCppCodeSubnodeArray.contains(nodeObj.NAME) && nodeObj.jsonDocument !== undefined && nodeObj.jsonDocument.length > 0){
                        translatorObj.translateToCppCodeSubnodeArray.push(nodeObj.NAME);
                        translatorObj.translateToCppCodeSubNode({
                            translatorObj: translatorObj,
                            nodeObj: nodeObj,
                            schematicOwnerId: null,
                            schematicOwnerName: null,
                            compileErrorLines: compileErrorLines,
                            lineNumberToFind: lineNumberToFind
                        });
                    }

                    /*
                     *  Translate blocks nested in loops or multilayered nodes, they MUST HAVE DEFINED METHOD .getSubNodesWithDiagramInside()
                     */
                    if (typeof nodeObj.getSubNodesWithDiagramInside == "function"){
                        let nodeObjChildrenWithDiagram = nodeObj.getSubNodesWithDiagramInside(translatorObj.translateToCppCodeSubnodeArray);
                        nodeObjChildrenWithDiagram.each(function(subnodeIndex, subnodeObj){
                            if (!translatorObj.translateToCppCodeSubnodeArray.contains(subnodeObj.NAME) && subnodeObj.jsonDocument !== undefined && subnodeObj.jsonDocument.length > 0){
                                translatorObj.translateToCppCodeSubnodeArray.push(subnodeObj.NAME);
                                translatorObj.translateToCppCodeSubNode({
                                    translatorObj: translatorObj,
                                    nodeObj: subnodeObj,
                                    schematicOwnerId: nodeObj.getId(),
                                    schematicOwnerName: nodeObj.NAME
                                });
                            }
                        });
                    }


                    /*************************************************************************************************************************************************
                     *  TRANSCRIPT NODES
                     *      - this should be after user defined blocks are transcripted to have efault terminals values stored in array
                     *      - here is block transcripted to C/C++ code line
                     */

                    /*
                     *    C++ code translation, getting node C++ declaration and code
                     *        node must NOT BE TERMINAL or
                     *        can be terminal but translateTerminalDeclaration == true    (transcripting top canvas)
                     */
                    if (nodeObj.translateToCppCodeDeclaration && (!nodeObj.userData.isTerminal || (nodeObj.userData.isTerminal && translateTerminalsDeclaration))){
                        let lineCountBefore = GraphLang.Utils.getLineCount(cCode);
                        cCode += nodeObj.translateToCppCodeDeclaration();
                        GraphLang.Utils.errorLinesObjectAssignSourceCanvasObject({
                            inputStr: cCode,
                            startLine: lineCountBefore,
                            errorLines: compileErrorLines,
                            lineOffset: codeLinesOffset,
                            errorSourceObj: nodeObj
                        });

                        //if searching for object which generates line try it here
                        if (lineNumberToFind !== null && translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null){
                            if (lineCountBefore >= lineNumberToFind) translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = nodeObj;
                        }
                    }

                    /*
                     *  TODO here must be default values for not connected node terminals, ie:
                     *      datatype figure_ID_port_Name = value;
                     *  or:
                     *      datatype figure_ID_port_Name;
                     */
                    if (nodeObj.jsonDocument !== undefined && nodeObj.jsonDocument.length > 0){
                        nodeObj.getInputPorts().each(function(portIndex, portObj){
                            if (portObj.getConnections().getSize() == 0){
                                console.log(`getting default port value: translateToCppCodeSubnodeInputTerminalsDefaultValuesArray["${nodeObj.NAME}"]["${portObj.getName()}"]`);
                                let defaultPortValues = translatorObj.translateToCppCodeSubnodeInputTerminalsDefaultValuesArray[`${nodeObj.NAME}`][portObj.getName()];
                                let lineCountBefore = GraphLang.Utils.getLineCount(cCode);
                                if (defaultPortValues && defaultPortValues.variableValue){
                                    cCode += `${defaultPortValues.datatype} node_${nodeObj.getId()}_inputPort_${defaultPortValues.variableName} = ${defaultPortValues.variableValue};\n`;
                                }else if (defaultPortValues){
                                    cCode += `${defaultPortValues.datatype} node_${nodeObj.getId()}_inputPort_${defaultPortValues.variableName};\n`;
                                }else{
                                    cCode += `//ERROR: No default port value for node "${nodeObj.NAME}" for input port "${portObj.getName()}"\n`;
                                }
                                GraphLang.Utils.errorLinesObjectAssignSourceCanvasObject({
                                    inputStr: cCode,
                                    startLine: lineCountBefore,
                                    errorLines: compileErrorLines,
                                    lineOffset: codeLinesOffset,
                                    errorSourceObj: nodeObj
                                });

                                //if searching for object which generates line try it here
                                if (lineNumberToFind !== null && translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null){
                                    if (lineCountBefore >= lineNumberToFind) translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = nodeObj;
                                }
                            }
                        });
                    }

                    /*
                     *  C/C++ code line generated
                     *      - input parameter to translate function is objectm this way there could be named parameters passed and easily tested and used inside function
                     */
                    if (nodeObj.translateToCppCode){
                        let lineCountBefore = GraphLang.Utils.getLineCount(cCode);

                        cCode += nodeObj.translateToCppCode({
                            nodeId: nodeObj.getId(),
                            codeLinesOffset: codeLinesOffset + lineCountBefore,
                            compileErrorLines: compileErrorLines,
                            breakpointParentId: null,
                            lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - lineCountBefore : null,
                            translatorObj: translatorObj
                        });

                        //console.log("--> ERROR SEARCHING NORMAL TRANSLATION NODE: " + nodeObj.NAME);  //TODO: This log message seems to be strange, needs to be check
                        GraphLang.Utils.errorLinesObjectAssignSourceCanvasObject({
                            inputStr: cCode,
                            startLine: lineCountBefore,
                            errorLines: compileErrorLines,
                            lineOffset: codeLinesOffset,
                            errorSourceObj: nodeObj
                        });

                        /*
                         *  If searching for some object which generates code line at some specific line check here if line was already generated
                         *  if yes store it in global variable
                         */
                        if (translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null && lineNumberToFind !== null && lineCountBefore >= lineNumberToFind){
                            translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = nodeObj;
                        }
                    }

                    /*
                     *  BREAKPOINT LIST FILLING FOR NODES
                     *      - for normal canvas nodes
                     *      - for loops and similar
                     */
                    if (nodeObj.getUserData() && nodeObj.getUserData().isSetBreakpoint){
                        let currentLineNumber = cCode.split("\n").length - 1;
                        translatorObj.translateToCppCodeBreakpointList.add({lineNumber: currentLineNumber, objectId: nodeObj.getId(), type: "node", parentId: null, parentName: null});
                    }
                    if (nodeObj.getBreakpointList){
                        translatorObj.translateToCppCodeBreakpointList.addAll(nodeObj.getBreakpointList());
                    }

                    /*
                     *  WATCH LIST getting from node
                     *      If node provides watch list get it from it, this is for Loops since they have subdiagrams
                     */
                    if (nodeObj.getWatchList){
                        translatorObj.translateToCppCodeWatchList.addAll(nodeObj.getWatchList());
                    }

                    /*
                     *    Translate POST code, like ending while or for loop
                     */
                    if (nodeObj.translateToCppCodePost){
                        let lineCountBefore = GraphLang.Utils.getLineCount(cCode);
                        cCode += nodeObj.translateToCppCodePost({
                            lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - lineCountBefore : null,
                            translatorObj: translatorObj
                        });
                        GraphLang.Utils.errorLinesObjectAssignSourceCanvasObject({
                            inputStr: cCode,
                            startLine: lineCountBefore,
                            errorLines: compileErrorLines,
                            lineOffset: codeLinesOffset,
                            errorSourceObj: nodeObj,
                        });

                        //if searching for object which generates line try it here
                        if (lineNumberToFind !== null && translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null){
                            if (lineCountBefore >= lineNumberToFind) translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = nodeObj;
                        }
                    }

                    /*
                     *  Check if wires connected to node have set breakpoint, if yes need to add code line into breakpoint list
                     *      - this is just for nodes on top canvas not inside loops
                     */
                    nodeObj.getOutputPorts().each(function(portIndex, portObj){
                        portObj.getConnections().each(function(wireIndex, wireObj){
                            let currentLineNumber = GraphLang.Utils.getLineCount(cCode);

                            /*
                             *  SET BREAKPOINT ON WIRE
                             */
                            if (wireObj.getUserData() && wireObj.getUserData().isSetBreakpoint){
                                translatorObj.translateToCppCodeBreakpointList.add({lineNumber: currentLineNumber, objectId: wireObj.getId(), objectVariableName: wireObj.getVariableName(), type: "wire", parentId: null, parentName: null});
                            }

                            /*
                             *  SET WATCH ON WIRE - watch can be just on wire since there is where data are floating
                             *      - this is ONLY PLACE where watch for wires is obtained
                             */
                            if (wireObj.getUserData() && wireObj.getUserData().isSetWatch){
                                translatorObj.translateToCppCodeWatchList.add({lineNumber: currentLineNumber, objectId: wireObj.getId(), objectVariableName: wireObj.getVariableName(), type: "wire", parentId: null, parentName: null});
                            }
                        });
                    });

                }
            });
        }

        /*
         *  Obtain additional used type definitions
         */
        translatorObj.typeDefinitionNeededList.each(function(definitionIndex, definitionStr){
            let definition = definitionStr.split("->");
            let className = definition[0].trim();
            let clusterName = definition[1].trim();
            translatorObj.translateToCppCodeClusterTypeDefinitionFromNode(className, clusterName);
        });

        /* erase flag for for loops at the end of this operation, to be able run again correctly, otherwise
        there will be orphans flags that loops were translated and it will make mess when multiple times
        executed this function without initializing ports */
        allNodes.each(function(nodeIndex, nodeObj){
            if (nodeObj.NAME.toLowerCase().search("loop") >= 0){
                nodeObj.getUserData().wasTranslatedToCppCode = false;
            }
        });

        /*********************************************************************************************************
         *  CPP aditional libs names remove duplicities, these libs are provided by SQL DB
         *********************************************************************************************************/
        translatorObj.translateToCppCodeLibrariesList.unique();

        /*********************************************************************************************************
         * CANVAS SCHEMATIC VALIDATION
         * TODO this should be done as first thing, but now it's here due there is no cluster definition array
         * filling at the beginning but should be placed there now for validation it's placed here
         *********************************************************************************************************/
        translatorObj.translateToCppCodeErrorList.addAll(
            GraphLang.Utils.validateCanvas(canvas, nodeName, translatorObj.translateClusterTypeDefinitionItems)
        );

        /*********************************************************************************************************
         *  WRITING ERRORS FOR USER INTO #helperPane
         *********************************************************************************************************/
        let outputTarget = document.getElementById("schematicErrors");
        outputTarget.innerHTML = "<b>Schematic errors:</b><br /><br />";
        translatorObj.translateToCppCodeErrorList.each(function(errorIndex, errorObj){
            let errorElement = document.createElement("span");
            errorElement.innerHTML = errorObj.type;
            errorElement.onclick = function(){GraphLang.Utils.userInteractiveErrorOnClick(errorObj);};
            errorElement.appendChild(document.createElement("br"));

            let errorElementMessage = document.createElement("span");
            errorElementMessage.innerHTML = errorObj.message;
            errorElement.appendChild(errorElementMessage);

            outputTarget.appendChild(errorElement);
            outputTarget.appendChild(document.createElement("hr"));
        });

        return cCode;
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @description Get C++ code for subnode, as there could be recursive translation of that same method therefore this must be separate method.
     * @param {Object} funcParams
     * @param {number} funcParams.schematicOwnerId
     * @param {string} funcParams.schematicOwnerName
     * @param {Object} funcParams.nodeObj
     * @param {number} funcParams.lineNumberToFind
     * @return {null}
     */
    translateToCppCodeSubNode = (funcParams) => {
        let translatorObj = Object.hasOwn(funcParams, "translatorObj") ? funcParams.translatorObj : this;

        let cCode = "";
        let cCodeParams = "";
        let cCodeReturnDatatype = "void";

        let SUB_NODE_ID = Object.hasOwn(funcParams, "schematicOwnerId") ? funcParams.schematicOwnerId : null;
        let SUB_NODE_NAME = Object.hasOwn(funcParams, "schematicOwnerName") ? funcParams.schematicOwnerName : null;

        let nodeObj = Object.hasOwn(funcParams, "nodeObj") ? funcParams.nodeObj : null;
        if (nodeObj === null) console.error(`Translating subnode, nodeObj must be defined in parameters!`);

        let lineNumberToFind = Object.hasOwn(funcParams, "lineNumberToFind") ? funcParams.lineNumberToFind : null;

        /*
         *      SET GLOBAL FLAG TO NOT CREATE TERMINALS DECLARATIONs
         */
        let translateTerminalsDeclaration = false;

        var divSubnodeCanvasId = 'subnodeCanvas_'+this.translateSubnodeCanvasArray.getSize();
        $('#subnodeCanvasContainer').append("<div id=\"" + divSubnodeCanvasId + "\" style=\"width: 1500px; height: 600px;\"></div>");
        var subnodeCanvas = new draw2d.Canvas(divSubnodeCanvasId);
        this.translateSubnodeCanvasArray.push([divSubnodeCanvasId, subnodeCanvas])

        /*
        var subnodeCanvas = appCanvas2;
        */

        appCanvas2.clear();

        GraphLang.Utils.displayContents2(nodeObj.jsonDocument, subnodeCanvas);
        //GraphLang.Utils.displayContentsFromClass(nodeObj, subnodeCanvas);

        let funcParamsCounter = 0;

        /*********************************************************************************************************************
         *  1. TRANSLATE AS FUNCTION PARAMS INPUT PARAMS
         *********************************************************************************************************************/
        subnodeCanvas.getFigures().each(function(figureIndex, figureObj) {
            /*
             *  INPUT TERMINAL TRANSCRIPTION AS PARAMS FOR FUNCTION DECLARATION
             */
            if (
                figureObj.userData &&
                figureObj.userData.isTerminal &&
                (figureObj.userData.isTerminal === 1 || figureObj.userData.isTerminal === true || figureObj.userData.isTerminal.toLowerCase() === "true") &&
                (typeof figureObj.translateToCppCodeAsParam === "function" || (typeof figureObj.getDatatype === "function" && typeof figureObj.getVariableName === "function")) &&
                figureObj.getInputPorts().getSize() === 0
            ) {
                //add trailing ',' if this is not first function input parameter
                if (funcParamsCounter > 0) cCodeParams += ', ';

                /*
                 *  Each function in C++ have input parameters which can have default parameters.
                 *  Here it will generate method params like:
                 *      int methodName(int paramA = 5, string paramB = "__value__", ...){
                 *          ...
                 */
                if (typeof figureObj.translateToCppCodeAsParam === "function") {
                    cCodeParams += figureObj.translateToCppCodeAsParam();
                } else if (typeof figureObj.getDatatype === "function" && typeof figureObj.getVariableName === "function") {
                    cCodeParams += figureObj.getDatatype() + " " + figureObj.getVariableName();
                } else {
                    cCodeParams += `/* ERROR Cannot translate function input param for figure "${figureObj.NAME}" id: ${figureObj.getid()} */`;
                }
                funcParamsCounter++;

                /*
                 *  push input terminal into array for case it's not connected and value must be assigned
                 *  assuming all terminal nodes has unique name
                 */
                if (translatorObj.translateToCppCodeSubnodeInputTerminalsDefaultValuesArray[nodeObj.NAME] == undefined) translatorObj.translateToCppCodeSubnodeInputTerminalsDefaultValuesArray[nodeObj.NAME] = {}
                translatorObj.translateToCppCodeSubnodeInputTerminalsDefaultValuesArray[nodeObj.NAME][figureObj.getUserData().nodeLabel] = {
                    datatype: figureObj.getDatatype(),
                    variableName: `${figureObj.getUserData().nodeLabel}`,
                    variableValue: figureObj.getVariableValueAsStr ? figureObj.getVariableValueAsStr() : ""
                };

                console.log(`added subnode port: translateToCppCodeSubnodeInputTerminalsDefaultValuesArray["${nodeObj.NAME}"]["${figureObj.getUserData().nodeLabel}"]`);
            }
        });

        /*********************************************************************************************************************
         *  2. TRANSLATE AS FUNCTION PARAMS OUTPUT PARAMS
         *********************************************************************************************************************/
        subnodeCanvas.getFigures().each(function(figureIndex, figureObj) {
            /*
             *  INPUT TERMINAL TRANSCRIPTION AS PARAMS FOR FUNCTION DECLARATION
             */
            if (
                figureObj.userData &&
                figureObj.userData.isTerminal &&
                (figureObj.userData.isTerminal === 1 || figureObj.userData.isTerminal === true || figureObj.userData.isTerminal.toLowerCase() === "true") &&
                (typeof figureObj.translateToCppCodeAsParam === "function" || (typeof figureObj.getDatatype === "function" && typeof figureObj.getVariableName === "function")) &&
                figureObj.getOutputPorts().getSize() === 0
            ){
                //add trailing ',' if this is not first function input parameter
                if (funcParamsCounter > 0) cCodeParams += ', ';

                /*
                 *  Each function in C++ have input parameters which can have default parameters.
                 *  Here it will generate method params like:
                 *      int methodName(int paramA = 5, string paramB = "__value__", ...){
                 *          ...
                 */
                if (typeof figureObj.translateToCppCodeAsParam === "function") {
                    cCodeParams += figureObj.translateToCppCodeAsParam();
                } else if (typeof figureObj.getDatatype === "function" && typeof figureObj.getVariableName === "function") {
                    cCodeParams += figureObj.getDatatype() + " " + figureObj.getVariableName();
                } else {
                    cCodeParams += `/* ERROR Cannot translate function input param for figure "${figureObj.NAME}" id: ${figureObj.getid()} */`;
                }
                funcParamsCounter++;

            }
        });

        /*********************************************************************************************************************
         *  3. BREAKPOINTS, GETTING RETURN DATATYPE IF THERE IS RETURN NODE in subnode
         *********************************************************************************************************************/
        subnodeCanvas.getFigures().each(function(figureIndex, figureObj){
            /*
             *  Breakpoint list fulfilment for SUB NODE
             *      - for normal canvas nodes
             *      - for loops and similar
             */
            if (figureObj.getUserData() && figureObj.getUserData().isSetBreakpoint){
                let currentLineNumber = cCode.split("\n").length - 1;
                translatorObj.translateToCppCodeBreakpointList.add({lineNumber: currentLineNumber, objectId: figureObj.getId(), type: "node", parentId: SUB_NODE_ID, parentName: SUB_NODE_NAME});
            }
            if (figureObj.getBreakpointList){
                let lineNumberOffset = cCode.split("\n").length - 1;
                figureObj.getBreakpointList().each(function(breakpointIndex, breakpointObj){
                    breakpointObj.lineNumber += lineNumberOffset;   //objects which has canvas inside doesn't know about outside world therefore need to add some offset to their breakpoint line numbers
                    translatorObj.translateToCppCodeBreakpointList.add(breakpointObj);
                });
            }
            /*
             *  TODO: Here must be check if wires connected to node have set breakpoint, if yes need to add code line into breakpoint list
             */
            figureObj.getOutputPorts().each(function(portIndex, portObj){
                portObj.getConnections().each(function(wireIndex, wireObj){
                    /*
                     *  Nested node getting breakpoints for NODES
                     */
                    if (wireObj.getUserData() && wireObj.getUserData().isSetBreakpoint){
                        let currentLineNumber = cCode.split("\n").length - 1;
                        translatorObj.translateToCppCodeBreakpointList.add({lineNumber: currentLineNumber, objectId: nodeObj.getId(), type: "wire", parentId: SUB_NODE_ID, parentName: SUB_NODE_NAME});
                    }

                    /*
                     *  Nested node getting watch for WIRES
                     */
                    if (wireObj.getUserData() && wireObj.getUserData().isSetWatch){
                        let currentLineNumber = cCode.split("\n").length - 1;
                        translatorObj.translateToCppCodeWatchList.add({lineNumber: currentLineNumber, objectId: nodeObj.getId(), type: "wire", parentId: SUB_NODE_ID, parentName: SUB_NODE_NAME});
                    }
                });
            });
            //END breakpoint list filling

            /*
             *  RETURN VALUE
             *      - if return node is found it asks for it datatype, if nothing is connected then it's undefined
             *      - in stored files nodes haven't 'NAME' property but have 'type' property
             *
             *
             *    Last iterated return is used as it's now, there SO THIS IS WRONG! shoulb be reworked somehow better.
             */
            if (figureObj.NAME.toLowerCase().search("return") > -1){
                cCodeReturnDatatype = figureObj.getDatatype();
            }
        });

        cCodeParams = cCodeParams.replace(/,\s*$/ ,"");    //remove last ',' if it's there
        cCode += cCodeReturnDatatype + ' ' + nodeObj.translateToCppCodeFunctionName() + "(" + cCodeParams + "){\n\t";

        /*
         *  Here is calling same parent C/C++ code transcription function on 2nd canvas
         */
        let currentLineNumber = GraphLang.Utils.getLineCount(cCode);
        cCode += translatorObj.translateCanvasToCppCode({
            canvas: subnodeCanvas,
            translateTerminalsDeclaration: false,
            nodeName: nodeObj.NAME,
            lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - currentLineNumber : null,  //TODO: Check how to right pass line number parameter
        }).replaceAll('\n','\n\t');

        cCode += "\n";  //to not have separate last curly bracket by tabulator
        cCode += '}' + "\n";

        //don't return any code, these functions are pushed into array and print after template is created
        //return cCode;
        translatorObj.translateToCppCodeFunctionsArray.push({
            node_owner_id: SUB_NODE_ID,
            node_owner_name: SUB_NODE_NAME,
            node_id: nodeObj.getId(),
            node_name: nodeObj.NAME,
            code: cCode
        });

        /*
            Remove canvas html element and destroy JS canvas in memory
         */
        translatorObj.translateSubnodeCanvasArray.each(function(canvasIndex, canvasObjArray){
            $("canvas").remove("#"+canvasObjArray[0]);
            canvasObjArray[1].destroy();
        });
    }

    /**
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @method translateToCppCodeClusterTypeDefinitionFromNode
     * @param {string} className - class in which cluster is defined
     * @returns {string} clusterName which type definition should be obtained
     * @description Load node schematic in auxiliary canvas and run translate process for cluster typedefinition.
     */
    translateToCppCodeClusterTypeDefinitionFromNode = (className, clusterName) => {
        let translatorObj = this;

        /*
         *  Create canvas
         */
        var divClusterTypeDefinitionCanvasId = 'clusterTypeDefinitionCanvas_'+this.translateClusterTypeDefinitionCanvasArray.getSize();
        $('#clusterTypeDefinitionCanvasContainer').append("<div id=\"" + divClusterTypeDefinitionCanvasId + "\" style=\"width: 1500px; height: 600px;\"></div>");
        var clusterTypeDefinitionCanvas = new draw2d.Canvas(divClusterTypeDefinitionCanvasId);
        this.translateSubnodeCanvasArray.push([divClusterTypeDefinitionCanvasId, clusterTypeDefinitionCanvas])

        /*
         *  Translate cluster code definition
         */
        let classObj = eval(`new ${className}()`);
        GraphLang.Utils.displayContents2(classObj.jsonDocument, clusterTypeDefinitionCanvas);

        clusterTypeDefinitionCanvas.getFigures().each(function(figureIndex, figureObj){
            if (
                (
                    (figureObj.getDatatype && figureObj.getDatatype().startsWith("clusterDatatype_")) ||
                    (figureObj.userData && figureObj.userData.isCluster === true)
                ) &&
                typeof figureObj.getNodeLabelText === "function" &&
                figureObj.getNodeLabelText() == clusterName
            ){
                translatorObj.translateToCppCodeTypeDefinitionArray.push(figureObj.translateToCppCodeTypeDefinition({translatorObj: translatorObj}));
                translatorObj.translateToCppCodeAdditionalIdNoHyphen.add(figureObj.getId().replaceAll('-', ''));    //add cluster ID into aditional IDs list, remove '-' due they are not used in clusters datatype name
                translatorObj.translateToCppCodeAdditionalId.add(figureObj.getId());    //add cluster ID into aditional IDs list

                translatorObj.translateClusterTypeDefinitionItems[figureObj.getDatatype()] = figureObj.getItemNamesDatatypesIndexes();

                //TODO here must be traversing through elements and if there is some constant which is also from some separate file find it and translate
            }
        });

        /*
         *  Destroy auxiliary canvas
         */
        this.translateSubnodeCanvasArray.each(function(canvasIndex, canvasObjArray){
            $("canvas").remove("#"+canvasObjArray[0]);
            canvasObjArray[1].destroy();
        });
    }

    /**
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @method getObjectWhichGenerateCodeAtLine
     * @param {integer} lineNumberToFind - code line which is going to be found which object generates its code
     * @returns {Object} figure object - canvas figure responsible for specified code line number
     * @description Transcript code and when line which is specified is generated returns object from canvas which has generated it.
     */
    getObjectWhichGenerateCodeAtLine = async (lineNumberToFind)=> {
        this.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = null;

        let codeTemplate = await GraphLang.Utils.getProjectCodeTemplate();    //need to get code template because there is different code wrapping for desktop and embedded
        this.getCppCode(this.translatorCanvasObj, false, codeTemplate, lineNumberToFind);

        if (this.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE == null) {
            let codeStartLineOffset = this.GLOBAL_CODE_LINE_OFFSET;
            let lineNumberWithoutOffset = lineNumberToFind - codeStartLineOffset;


            this.translateCanvasToCppCode({
                canvas: this.translatorCanvasObj,
                translateTerminalsDeclaration: true,
                lineNumberToFind: lineNumberWithoutOffset
            });
        }

        return this.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE;
    }

    /**
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @method getCppCodeUsingTemplate_embedded
     * @param {draw2d.Canvas} canvas - schematic which will be serialized to JSON
     * @param {boolean} showCode - if true there is code showed in alert message after click on button
     * @returns {string} C/C++ code as string
     * @description Generate C/C++ code using template written in this function.
     */
    getCppCodeUsingTemplate_embedded = (canvas, showCode = true, translateCanvasToCodeFunction, lineNumberToFind = null) =>{
        let translatorObj = this;

        /******************************************************************************
         * Init buffers needed for translation process
         *******************************************************************************/
        this.initTranslateToCppBuffers();

        /******************************************************************************
         * Translate canvas to C/C++ code
         *******************************************************************************/
        let cCode = translateCanvasToCodeFunction({
            canvas: canvas,
            translateTerminalsDeclaration: true
        });

        let template_cCode = "";

        template_cCode += "\n";
        template_cCode += this.getCppCodeImport();
        template_cCode += "\n";

        template_cCode += `typedef int int32;\n`;
        template_cCode += `typedef int undefined;\n`;
        template_cCode += `typedef unsigned int uint;\n`;
        template_cCode += `typedef float numeric;\n`;

        //error wires are used to define execution order, they need type unless some node (cluster) already defines errorDatatype
        let typeDefinitionCode = this.getCppCodeTypeDefinition();
        if (!/errorDatatype\s*[;{]/.test(typeDefinitionCode)) template_cCode += `typedef int errorDatatype;\n`;

        template_cCode += "\n";
        template_cCode += typeDefinitionCode;
        template_cCode += "\n";

        /******************************************************************************
         * SubNode code printed as sub functions
         *******************************************************************************/
        template_cCode += "/************* BEGIN Transcripted SubNode function definitions ************/\n\n";
        this.GLOBAL_CODE_LINE_OFFSET_BEFORE_SUBNODES = GraphLang.Utils.getLineCount(template_cCode) + 1;    //+1 because there \n in fron of each subnode code

        this.translateToCppCodeFunctionsCodeStr = new draw2d.util.ArrayList();  //removes duplicates
        this.translateToCppCodeFunctionsArray.each((subnodeIndex, subnodeObj) => {
            translatorObj.translateToCppCodeFunctionsCodeStr.add(subnodeObj.code);
        });
        this.translateToCppCodeFunctionsCodeStr.unique();  //removes duplicates
        this.translateToCppCodeFunctionsCodeStr.each(function(functionIndex, functionCodeStr){
            template_cCode += "\n";
            template_cCode += functionCodeStr;
            template_cCode += "\n";

            if (lineNumberToFind){
                if (translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null && GraphLang.Utils.getLineCount(template_cCode) > lineNumberToFind){

                    let subnodeInfoWhichGeneratesCodeLine = null
                    translatorObj.translateToCppCodeFunctionsArray.each((functionInfoIndex, functionInfoObj) => {
                        if (functionInfoObj.code === functionCodeStr){
                            subnodeInfoWhichGeneratesCodeLine = functionInfoObj;
                        }
                    });

                    let tempNodeObj = eval(`new ${subnodeInfoWhichGeneratesCodeLine.node_name}()`);
                    translatorObj.translateToCppCodeSubNode({
                        schematicOwnerId: subnodeInfoWhichGeneratesCodeLine.node_owner_id,
                        schematicOwnerName: subnodeInfoWhichGeneratesCodeLine.node_owner_name,
                        nodeObj: tempNodeObj,
                        lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - translatorObj.GLOBAL_CODE_LINE_OFFSET_BEFORE_SUBNODES : null,
                    });
                }
            }
        });
        template_cCode += "/************* END Transcripted SubNode function definitions ************/\n\n";

        template_cCode += "void setup() {   /****************** MAIN() ****************************/\n";
        // template_cCode += "\n";

        //add offset to breakpoints line numbers since here before is some code generated and breakpoints were counted just from canvas code
        let lineNumberOffset = GraphLang.Utils.getLineCount(template_cCode);
        this.translateToCppCodeBreakpointList.each(function(breakpointIndex, breakpointObject){
            breakpointObject.lineNumber += lineNumberOffset;
        });
        this.translateToCppCodeWatchList.each(function(watchIndex, watchObject){
            watchObject.lineNumber += lineNumberOffset;
        });
        this.GLOBAL_CODE_LINE_OFFSET = lineNumberOffset;

        template_cCode += cCode;
        template_cCode += "\n";
        template_cCode += "}\n";
        template_cCode += "\n";
        template_cCode += "//loop function left empty as whole code is generated inside setup(), this should be never reached\n";
        template_cCode += "void loop() {\n";
        template_cCode += "\t/* generated code is in setup() */\n";
        template_cCode += "}\n";

        cCode = template_cCode;

        /******************************************************************************
         * REWRITE IDs to HUMAN READABLE NUMBERS (starts from 1,2,...,N)
         *******************************************************************************/
        cCode = GraphLang.Utils.rewriteIDtoNumbers(canvas, cCode, this.translateToCppCodeAdditionalId, this.translateToCppCodeAdditionalIdNoHyphen);

        var copyElement = document.createElement('textarea');
        copyElement.innerHTML = cCode;
        copyElement = document.body.appendChild(copyElement);
        copyElement.select();
        document.execCommand('copy');
        copyElement.remove();

        if (showCode) alert(cCode); //DEBUG show code in alert message

        GraphLang.Utils.initAllPortToDefault(canvas);
        return cCode; //return C/C++ code as string
    }

    /**
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @method getCppCodeUsingTemplate_desktop
     * @param {draw2d.Canvas} canvas - schematic which will be serialize to JSON
     * @param {boolean} showCode - if true there is code showed in alert message after click on button
     * @returns {string} C/C++ code as string
     * @description Generate C/C++ code for desktop.
     */
    getCppCodeUsingTemplate_desktop = (canvas, showCode = true, translateCanvasToCodeFunction, lineNumberToFind = null) =>{
        let translatorObj = this;

        /******************************************************************************
         * Init buffers needed for translation process
         *******************************************************************************/
        this.initTranslateToCppBuffers();


        /******************************************************************************
         * Translate canvas to C/C++ code
         *******************************************************************************/
        let cCode = translateCanvasToCodeFunction({
            canvas: canvas,
            translateTerminalsDeclaration: true
        });


        /******************************************************************************
         * TEMPLATE START
         *******************************************************************************/
        var template_cCode = "";

        template_cCode += "//THIS CODE IS GENERATED FROM GraphLang -> getCppCodeUsingTemplate_desktop\n";
        template_cCode += "\n";

        template_cCode += "//import libraries\n";
        template_cCode += this.getCppCodeImport();
        template_cCode += "\n";

        template_cCode += `//type definitions for datatypes in GraphLang -> C++ types\n`;
        template_cCode += `typedef int errorDatatype;\n`;
        template_cCode += `typedef int int32;\n`;
        template_cCode += `typedef int undefined;\n`;
        template_cCode += `typedef unsigned int uint;\n`;
        template_cCode += `typedef float numeric;\n`;
        template_cCode += `typedef int polymorphic;  //THIS IS NOT EXACTLY RIGHT but usable for now\n\n`;

        template_cCode += "using namespace std;\n";
        template_cCode += "\n";

        template_cCode += "\n";
        template_cCode += this.getCppCodeTypeDefinition();
        template_cCode += "\n";

        /******************************************************************************
         * SubNode code printed as subfunctions
         *******************************************************************************/
        template_cCode += "/************* BEGIN Transcripted SubNode function definitions ************/\n\n";
        this.GLOBAL_CODE_LINE_OFFSET_BEFORE_SUBNODES = GraphLang.Utils.getLineCount(template_cCode) + 1;    //+1 because there \n in fron of each subnode code

        this.translateToCppCodeFunctionsCodeStr = new draw2d.util.ArrayList();  //removes duplicates
        this.translateToCppCodeFunctionsArray.each((subnodeIndex, subnodeObj) => {
            translatorObj.translateToCppCodeFunctionsCodeStr.add(subnodeObj.code);
        });
        this.translateToCppCodeFunctionsCodeStr.unique();  //removes duplicates
        this.translateToCppCodeFunctionsCodeStr.each(function(functionIndex, functionCodeStr){
            template_cCode += "\n";
            template_cCode += functionCodeStr;
            template_cCode += "\n";

            if (lineNumberToFind){
                if (translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null && GraphLang.Utils.getLineCount(template_cCode) > lineNumberToFind){
                    translatorObj.translateToCppCodeFunctionsArray.each((functionInfoIndex, functionInfoObj) => {
                        if (functionInfoObj.code === functionCodeStr){
                            translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = functionInfoObj;
                        }
                    });
                }
            }
        });
        template_cCode += "/************* END Transcripted SubNode function definitions ************/\n\n";

        template_cCode += "int main() {\n";
        template_cCode += "\n";

        //add offset to breakpoints line numbers since here before is some code generated and breakpoints were counted just from canvas code
        let lineNumberOffset = GraphLang.Utils.getLineCount(template_cCode);
        this.translateToCppCodeBreakpointList.each(function(breakpointIndex, breakpointObject){
            breakpointObject.lineNumber += lineNumberOffset;
        });
        this.translateToCppCodeWatchList.each(function(watchIndex, watchObject){
            watchObject.lineNumber += lineNumberOffset;
        });
        this.GLOBAL_CODE_LINE_OFFSET = lineNumberOffset;

        //add program startpoint main() into breakpoint list, in debug mode it's first stop where it's waiting during stepping
        this.translateToCppCodeBreakpointList.add({lineNumber: lineNumberOffset, objectId: null, type: "programStart", parent: null});

        template_cCode += cCode;
        template_cCode += "\n";
        template_cCode += "return 0;    //<-- THIS IS HARDCODED IN TEMPLATE!\n";
        template_cCode += "}\n";

        cCode = template_cCode;

        /******************************************************************************
         * REWRITE IDs to HUMAN READABLE NUMBERS (starts from 1,2,...,N)
         *******************************************************************************/
        cCode = GraphLang.Utils.rewriteIDtoNumbers(canvas, cCode, this.translateToCppCodeAdditionalId, this.translateToCppCodeAdditionalIdNoHyphen);

        /*
         *  Copy code into clipboard
         */
        var copyElement = document.createElement('textarea');
        copyElement.innerHTML = cCode;
        copyElement = document.body.appendChild(copyElement);
        copyElement.select();
        document.execCommand('copy');
        copyElement.remove();

        if (showCode) alert(cCode); //DEBUG show code in alert message

        GraphLang.Utils.initAllPortToDefault(canvas);
        return cCode; //return C/C++ code as string
    }

    /**
     * @method
     * @instance
     * @memberOf TranslateToCppCode_2_TranslatorObject
     * @description Get C++ code top template for webassembly for ecmascript.
     * @param {Object} canvas
     * @param {boolean} showCode
     * @param {function} translateCanvasToCodeFunction
     * @param {number|null} lineNumberToFind
     * @return {null}
     */
    getCppCodeUsingTemplate_webassembly = (canvas, showCode = true, translateCanvasToCodeFunction, lineNumberToFind = null) =>{
        let translatorObj = this;

        /******************************************************************************
         * Init buffers needed for translation process
         *******************************************************************************/
        this.initTranslateToCppBuffers();


        /******************************************************************************
         * Translate canvas to C/C++ code
         *******************************************************************************/
        let cCode = translateCanvasToCodeFunction({
            canvas: canvas,
            translateTerminalsDeclaration: true
        });


        /******************************************************************************
         * TEMPLATE START
         *******************************************************************************/
        var template_cCode = "";

        template_cCode += "//THIS CODE IS GENERATED FROM GraphLang -> getCppCodeUsingTemplate_webassembly\n";
        template_cCode += "\n";

        template_cCode += "//import libraries\n";
        template_cCode += this.getCppCodeImport();
        template_cCode += "\n";

        template_cCode += "#ifdef WASM_BUILD\n";
        template_cCode += "#include <emscripten/emscripten.h>\n";
        template_cCode += "#endif\n";
        template_cCode += "\n";

        template_cCode += "using namespace std;\n";
        template_cCode += "\n";

        template_cCode += "#ifdef WASM_BUILD\n";
        template_cCode += "extern \"C\" {\n";
        template_cCode += "#endif\n";
        template_cCode += "\n";

        template_cCode += this.getCppCodeTypeDefinition();
        template_cCode += "\n";

        /******************************************************************************
         * SubNode code printed as subfunctions
         *******************************************************************************/
        template_cCode += "/************* BEGIN Transcripted SubNode function definitions ************/\n\n";
        this.GLOBAL_CODE_LINE_OFFSET_BEFORE_SUBNODES = GraphLang.Utils.getLineCount(template_cCode) + 1;    //+1 because there \n in fron of each subnode code

        this.translateToCppCodeFunctionsCodeStr = new draw2d.util.ArrayList();  //removes duplicates
        this.translateToCppCodeFunctionsArray.each((subnodeIndex, subnodeObj) => {
            translatorObj.translateToCppCodeFunctionsCodeStr.add(subnodeObj.code);
        });
        this.translateToCppCodeFunctionsCodeStr.unique();  //removes duplicates
        this.translateToCppCodeFunctionsCodeStr.each(function(functionIndex, functionCodeStr){
            template_cCode += "\n";
            template_cCode += "EMSCRIPTEN_KEEPALIVE\n";
            template_cCode += functionCodeStr;
            template_cCode += "\n";

            if (lineNumberToFind){
                if (translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null && GraphLang.Utils.getLineCount(template_cCode) > lineNumberToFind){
                    translatorObj.translateToCppCodeFunctionsArray.each((functionInfoIndex, functionInfoObj) => {
                        if (functionInfoObj.code === functionCodeStr){
                            translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = functionInfoObj;
                        }
                    });
                }
            }
        });
        template_cCode += "/************* END Transcripted SubNode function definitions ************/\n\n";

        template_cCode += "#ifdef WASM_BUILD\n";
        template_cCode += "}\n";
        template_cCode += "#endif\n";
        template_cCode += "\n";

        template_cCode += "int main() {\n";
        template_cCode += "\n";

        //add offset to breakpoints line numbers since here before is some code generated and breakpoints were counted just from canvas code
        let lineNumberOffset = GraphLang.Utils.getLineCount(template_cCode);
        this.translateToCppCodeBreakpointList.each(function(breakpointIndex, breakpointObject){
            breakpointObject.lineNumber += lineNumberOffset;
        });
        this.translateToCppCodeWatchList.each(function(watchIndex, watchObject){
            watchObject.lineNumber += lineNumberOffset;
        });
        this.GLOBAL_CODE_LINE_OFFSET = lineNumberOffset;

        //add program startpoint main() into breakpoint list, in debug mode it's first stop where it's waiting during stepping
        this.translateToCppCodeBreakpointList.add({lineNumber: lineNumberOffset, objectId: null, type: "programStart", parent: null});

        template_cCode += cCode;
        template_cCode += "\n";
        template_cCode += "#ifdef WASM_BUILD\n";
        template_cCode += "\temscripten_exit_with_live_runtime();\n";
        template_cCode += "#endif\n";
        template_cCode += "return 0;    //<-- THIS IS HARDCODED IN TEMPLATE!\n";
        template_cCode += "}\n";

        cCode = template_cCode;

        /******************************************************************************
         * REWRITE IDs to HUMAN READABLE NUMBERS (starts from 1,2,...,N)
         *******************************************************************************/
        cCode = GraphLang.Utils.rewriteIDtoNumbers(canvas, cCode, this.translateToCppCodeAdditionalId, this.translateToCppCodeAdditionalIdNoHyphen);

        /*
         *  Copy code into clipboard
         */
        var copyElement = document.createElement('textarea');
        copyElement.innerHTML = cCode;
        copyElement = document.body.appendChild(copyElement);
        copyElement.select();
        document.execCommand('copy');
        copyElement.remove();

        if (showCode) alert(cCode); //DEBUG show code in alert message

        GraphLang.Utils.initAllPortToDefault(canvas);
        return cCode; //return C/C++ code as string
    }

}
