/**
 *  @author LuboJ
 *  @description trim(text)
 *  Removes spaces, tabs and line ends from beginning and end of string (ie. line read from file or serial port).
 *  C++: [](const std::string& v){ size_t b = v.find_first_not_of(" \t\r\n"); if (b == std::string::npos) return std::string(); size_t e = v.find_last_not_of(" \t\r\n"); return v.substr(b, e - b + 1); }({text})
 *  python: {text}.strip()
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Input string.
 *  @returns {string} result - output port, Trimmed string.
 */
HwRaspiZero.String.trim = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.trim",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // text
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("text");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Input string.";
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
        port.userData.docString = "Trimmed string.";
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
        shape = this.canvas.paper.text(0,0,"[ab]");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"[ab]","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"trim");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"trim","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>trim(text)</b> - HwRaspiZero.String.trim<br/>Removes spaces, tabs and line ends from beginning and end of string (ie. line read from file or serial port).<ul><li><i>text</i> - Input string.</li><li><i>result</i> (output) - Trimmed string.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& v){ size_t b = v.find_first_not_of(\" \\t\\r\\n\"); if (b == std::string::npos) return std::string(); size_t e = v.find_last_not_of(\" \\t\\r\\n\"); return v.substr(b, e - b + 1); }({text})", "requires": []}],
    raspiPythonTemplates: [{"code": "{text}.strip()", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
