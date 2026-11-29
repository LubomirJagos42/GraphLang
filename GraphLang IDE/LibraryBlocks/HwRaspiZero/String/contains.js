/**
 *  @author LuboJ
 *  @description contains(text, find)
 *  Returns true when text contains find.
 *  C++: (std::string({text}).find({find}) != std::string::npos)
 *  python: ({find} in {text})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Searched string.
 *  @param {string} find - input port, String to find.
 *  @returns {bool} result - output port, True when found.
 */
HwRaspiZero.String.contains = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.contains",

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
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.docString = "True when found.";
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
        shape = this.canvas.paper.text(0,0,"a?b");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"a?b","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"contains");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"contains","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>contains(text, find)</b> - HwRaspiZero.String.contains<br/>Returns true when text contains find.<ul><li><i>text</i> - Searched string.</li><li><i>find</i> - String to find.</li><li><i>result</i> (output) - True when found.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text", "find"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(std::string({text}).find({find}) != std::string::npos)", "requires": []}],
    raspiPythonTemplates: [{"code": "({find} in {text})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
