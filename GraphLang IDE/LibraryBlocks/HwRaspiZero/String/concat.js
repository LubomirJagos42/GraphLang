/**
 *  @author LuboJ
 *  @description concat(a, b)
 *  Joins two strings into one (a followed by b).
 *  C++: std::string({a}) + std::string({b})
 *  python: str({a}) + str({b})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} a - input port, First string.
 *  @param {string} b - input port, Second string.
 *  @returns {string} result - output port, a + b.
 */
HwRaspiZero.String.concat = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.concat",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // a
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("a");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "First string.";
        // b
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("b");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Second string.";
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
        port.userData.docString = "a + b.";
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
        shape = this.canvas.paper.text(0,0,"a+b");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"a+b","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"concat");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"concat","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>concat(a, b)</b> - HwRaspiZero.String.concat<br/>Joins two strings into one (a followed by b).<ul><li><i>a</i> - First string.</li><li><i>b</i> - Second string.</li><li><i>result</i> (output) - a + b.</li></ul><i>Tip:</i> Convert numbers to text first by String.to_string or String.formatDouble.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["a", "b"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "std::string({a}) + std::string({b})", "requires": []}],
    raspiPythonTemplates: [{"code": "str({a}) + str({b})", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
