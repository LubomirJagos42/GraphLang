/**
 *  @author LuboJ
 *  @description startsWith(text, prefix)
 *  Returns true when text begins with prefix.
 *  C++: (std::string({text}).rfind({prefix}, 0) == 0)
 *  python: {text}.startswith({prefix})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Input string.
 *  @param {string} prefix - input port, Expected beginning.
 *  @returns {bool} result - output port, True when text starts with prefix.
 */
HwRaspiZero.String.startsWith = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.startsWith",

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
        // prefix
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("prefix");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Expected beginning.";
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
        port.userData.datatype = "bool";
        port.userData.docString = "True when text starts with prefix.";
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
        shape = this.canvas.paper.text(0,0,"ab..");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"ab..","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"startsWith");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"startsWith","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>startsWith(text, prefix)</b> - HwRaspiZero.String.startsWith<br/>Returns true when text begins with prefix.<ul><li><i>text</i> - Input string.</li><li><i>prefix</i> - Expected beginning.</li><li><i>result</i> (output) - True when text starts with prefix.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text", "prefix"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(std::string({text}).rfind({prefix}, 0) == 0)", "requires": []}],
    raspiPythonTemplates: [{"code": "{text}.startswith({prefix})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
