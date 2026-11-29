/**
 *  @author LuboJ
 *  @description join(parts, delimiter)
 *  Joins array of strings into one string, delimiter is put between items.
 *  C++: [](const std::vector<std::string>& items, const std::string& d){ std::string r; for (size_t i = 0; i < items.size(); i++){ if (i > 0) r += d; r += items[i]; } return r; }({parts}, {delimiter})
 *  python: str({delimiter}).join(str(item) for item in {parts})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {vector<string>} parts - input port, Array of strings.
 *  @param {string} delimiter - input port, Separator.
 *  @returns {string} result - output port, Joined string.
 */
HwRaspiZero.String.join = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.join",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // parts
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("parts");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "vector<string>";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Array of strings.";
        // delimiter
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("delimiter");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Separator.";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.docString = "Joined string.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F3D957");
        port.setName("errorOut");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.docString = "Error/order output, connect to errorIn of node which must run after this one.";

        this.persistPorts=false;
    },

    createShapeElement : function()
    {
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },

    createSet: function(){
        this.canvas.paper.setStart();
        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,20L100,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M28,18L72,18L72,40L28,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,"a,b");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"a,b","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"join");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"join","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

   applyAlpha: function()
   {
   },

   layerGet: function(name, attributes)
   {
      if(this.svgNodes===null) return null;

      var result=null;
      this.svgNodes.some(function(shape){
         if(shape.data("name")===name){
            result=shape;
         }
         return result!==null;
      });

      return result;
   },

   layerAttr: function(name, attributes)
   {
     if(this.svgNodes===null) return;

     this.svgNodes.forEach(function(shape){
             if(shape.data("name")===name){
                  shape.attr(attributes);
             }
     });
   },

   layerShow: function(name, flag, duration)
   {
      if(this.svgNodes===null) return;

      if(duration){
        this.svgNodes.forEach(function(node){
            if(node.data("name")===name){
                if(flag){
                    node.attr({ opacity : 0 }).show().animate({ opacity : 1 }, duration);
                }
                else{
                    node.animate({ opacity : 0 }, duration, function () { this.hide() });
                }
            }
        });
      }
      else{
          this.svgNodes.forEach(function(node){
              if(node.data("name")===name){
                   if(flag){node.show();}
                   else{node.hide();}
               }
           });
      }
   },

    getParameterSettings: function()
    {
        return [];
    },

    /**
     * @method
     */
    addPort: function(port, locator)
    {
        this._super(port, locator);
        return port;
    },

    /**
     * @method
     * Return an objects with all important attributes for XML or JSON serialization
     *
     * @returns {Object}
     */
    getPersistentAttributes : function()
    {
        var memento = this._super();

        // add all decorations to the memento
        //
        memento.labels = [];
        this.children.each(function(i,e){
            var labelJSON = e.figure.getPersistentAttributes();
            labelJSON.locator=e.locator.NAME;
            memento.labels.push(labelJSON);
        });

        return memento;
    },

    /**
     * @method
     * Read all attributes from the serialized properties and transfer them into the shape.
     *
     * @param {Object} memento
     * @returns
     */
    setPersistentAttributes : function(memento)
    {
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //size from init(), older schematics stored different sizes which would stretch current shape
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);

        // remove all decorations created in the constructor of this element
        //
        this.resetChildren();

        // and add all children of the JSON document.
        //
        $.each(memento.labels, $.proxy(function(i,json){
            // create the figure stored in the JSON
            var figure =  eval("new "+json.type+"()");

            // apply all attributes
            figure.attr(json);

            // instantiate the locator
            var locator =  eval("new "+json.locator+"()");

            // add the new figure as child to this figure
            this.add(figure, locator);
        },this));
    },

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],

    docString: "<b>join(parts, delimiter)</b> - HwRaspiZero.String.join<br/>Joins array of strings into one string, delimiter is put between items.<ul><li><i>parts</i> - Array of strings.</li><li><i>delimiter</i> - Separator.</li><li><i>result</i> (output) - Joined string.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["parts", "delimiter"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::vector<std::string>& items, const std::string& d){ std::string r; for (size_t i = 0; i < items.size(); i++){ if (i > 0) r += d; r += items[i]; } return r; }({parts}, {delimiter})", "requires": []}],
    raspiPythonTemplates: [{"code": "str({delimiter}).join(str(item) for item in {parts})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
