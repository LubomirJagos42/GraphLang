/**
 *  @author LuboJ
 *  @description indexOf(text, find)
 *  Returns index of first occurrence of find in text or -1 when it is not there.
 *  C++: [](const std::string& v, const std::string& f){ size_t p = v.find(f); return p == std::string::npos ? -1 : (int)p; }({text}, {find})
 *  python: {text}.find({find})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Searched string.
 *  @param {string} find - input port, String to find.
 *  @returns {int} index - output port, Index or -1.
 */
HwRaspiZero.String.indexOf = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.indexOf",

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
        port.userData.docString = "Searched string.";
        // find
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("find");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "String to find.";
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
        // index
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("index");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Index or -1.";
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
        shape = this.canvas.paper.text(0,0,"find");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"find","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"indexOf");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"indexOf","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>indexOf(text, find)</b> - HwRaspiZero.String.indexOf<br/>Returns index of first occurrence of find in text or -1 when it is not there.<ul><li><i>text</i> - Searched string.</li><li><i>find</i> - String to find.</li><li><i>index</i> (output) - Index or -1.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text", "find"],
    raspiOptionalInputs: [],
    raspiOutput: "index",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](const std::string& v, const std::string& f){ size_t p = v.find(f); return p == std::string::npos ? -1 : (int)p; }({text}, {find})", "requires": []}],
    raspiPythonTemplates: [{"code": "{text}.find({find})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
