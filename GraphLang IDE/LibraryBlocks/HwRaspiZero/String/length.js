/**
 *  @author LuboJ
 *  @description length(text)
 *  Returns number of characters (bytes) in string.
 *  C++: (int)std::string({text}).length()
 *  python: len({text})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Input string.
 *  @returns {int} length - output port, String length.
 */
HwRaspiZero.String.length = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.length",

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
        // length
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("length");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "String length.";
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
        shape = this.canvas.paper.text(0,0,"len");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"len","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"length");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"length","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>length(text)</b> - HwRaspiZero.String.length<br/>Returns number of characters (bytes) in string.<ul><li><i>text</i> - Input string.</li><li><i>length</i> (output) - String length.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text"],
    raspiOptionalInputs: [],
    raspiOutput: "length",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(int)std::string({text}).length()", "requires": []}],
    raspiPythonTemplates: [{"code": "len({text})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
