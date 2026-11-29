/**
 *  @author LuboJ
 *  @description toDouble(text)
 *  Converts text to real number, invalid text gives 0.0 (C atof).
 *  C++: std::atof(std::string({text}).c_str())
 *  python: graphlang_str_to_double({text})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} text - input port, Text with number.
 *  @returns {double} value - output port, Real value.
 */
HwRaspiZero.String.toDouble = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.toDouble",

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
        port.userData.docString = "Text with number.";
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
        // value
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.docString = "Real value.";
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
        shape = this.canvas.paper.text(0,0,"\"1.5\"");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"\"1.5\"","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"toDouble");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"toDouble","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>toDouble(text)</b> - HwRaspiZero.String.toDouble<br/>Converts text to real number, invalid text gives 0.0 (C atof).<ul><li><i>text</i> - Text with number.</li><li><i>value</i> (output) - Real value.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["text"],
    raspiOptionalInputs: [],
    raspiOutput: "value",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "std::atof(std::string({text}).c_str())", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_str_to_double({text})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "# GraphLang HwRaspiZero string conversion helpers, invalid text gives 0 like C atoi()/atof()\ndef graphlang_str_to_int(text):\n    try:\n        return int(float(str(text).strip()))\n    except ValueError:\n        return 0\n\ndef graphlang_str_to_double(text):\n    try:\n        return float(str(text).strip())\n    except ValueError:\n        return 0.0\n",

});
