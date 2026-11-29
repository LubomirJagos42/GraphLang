/**
 *  @author LuboJ
 *  @description formatDouble(value, decimals)
 *  Converts real number to text with fixed number of decimal places, ie. 3.14159 with 2 decimals gives "3.14".
 *  C++: [](double v, int d){ char buffer[64]; std::snprintf(buffer, sizeof(buffer), "%.*f", d, v); return std::string(buffer); }({value}, {decimals})
 *  python: ("%.*f" % ({decimals}, {value}))
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {double} value - input port, Number.
 *  @param {int} decimals - input port, Decimal places.
 *  @returns {string} text - output port, Formatted text.
 */
HwRaspiZero.String.formatDouble = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.formatDouble",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Number.";
        // decimals
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("decimals");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Decimal places.";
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
        // text
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("text");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.docString = "Formatted text.";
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
        shape = this.canvas.paper.text(0,0,"1.50");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"1.50","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"format");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"format","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>formatDouble(value, decimals)</b> - HwRaspiZero.String.formatDouble<br/>Converts real number to text with fixed number of decimal places, ie. 3.14159 with 2 decimals gives \"3.14\".<ul><li><i>value</i> - Number.</li><li><i>decimals</i> - Decimal places.</li><li><i>text</i> (output) - Formatted text.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["value", "decimals"],
    raspiOptionalInputs: [],
    raspiOutput: "text",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "[](double v, int d){ char buffer[64]; std::snprintf(buffer, sizeof(buffer), \"%.*f\", d, v); return std::string(buffer); }({value}, {decimals})", "requires": []}],
    raspiPythonTemplates: [{"code": "(\"%.*f\" % ({decimals}, {value}))", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
