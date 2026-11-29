/**
 *  @author LuboJ
 *  @description toUpper(text)
 *  Converts letters to upper case.
 *  C++: [](std::string v){ std::transform(v.begin(), v.end(), v.begin(), [](unsigned char c){ return (char)std::toupper(c); }); return v; }({text})
 *  python: {text}.upper()
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Input string.
 *  @returns {string} result - output port, Upper case string.
 */
HwRaspiZero.String.toUpper = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.toUpper",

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
        port.userData.docString = "Upper case string.";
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
        shape = this.canvas.paper.text(0,0,"ABC");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"ABC","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"upper");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"upper","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>toUpper(text)</b> - HwRaspiZero.String.toUpper<br/>Converts letters to upper case.<ul><li><i>text</i> - Input string.</li><li><i>result</i> (output) - Upper case string.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](std::string v){ std::transform(v.begin(), v.end(), v.begin(), [](unsigned char c){ return (char)std::toupper(c); }); return v; }({text})", "requires": []}],
    raspiPythonTemplates: [{"code": "{text}.upper()", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
