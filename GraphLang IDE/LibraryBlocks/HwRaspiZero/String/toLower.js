/**
 *  @author LuboJ
 *  @description toLower(text)
 *  Converts letters to lower case.
 *  C++: [](std::string v){ std::transform(v.begin(), v.end(), v.begin(), [](unsigned char c){ return (char)std::tolower(c); }); return v; }({text})
 *  python: {text}.lower()
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Input string.
 *  @returns {string} result - output port, Lower case string.
 */
HwRaspiZero.String.toLower = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.toLower",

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
        port.userData.docString = "Lower case string.";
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
        shape = this.canvas.paper.text(0,0,"abc");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"abc","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"lower");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"lower","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>toLower(text)</b> - HwRaspiZero.String.toLower<br/>Converts letters to lower case.<ul><li><i>text</i> - Input string.</li><li><i>result</i> (output) - Lower case string.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](std::string v){ std::transform(v.begin(), v.end(), v.begin(), [](unsigned char c){ return (char)std::tolower(c); }); return v; }({text})", "requires": []}],
    raspiPythonTemplates: [{"code": "{text}.lower()", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
