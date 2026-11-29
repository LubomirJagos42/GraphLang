/**
 *  @author LuboJ
 *  @description equals(a, b)
 *  Returns true when both strings are same (case sensitive).
 *  C++: (std::string({a}) == std::string({b}))
 *  python: (str({a}) == str({b}))
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {string} a - input port, First string.
 *  @param {string} b - input port, Second string.
 *  @returns {bool} result - output port, True when equal.
 */
HwRaspiZero.String.equals = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.String.equals",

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
        port.userData.datatype = "bool";
        port.userData.docString = "True when equal.";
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
        shape = this.canvas.paper.text(0,0,"a=b");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"a=b","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"String");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"String","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"equals");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"equals","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>equals(a, b)</b> - HwRaspiZero.String.equals<br/>Returns true when both strings are same (case sensitive).<ul><li><i>a</i> - First string.</li><li><i>b</i> - Second string.</li><li><i>result</i> (output) - True when equal.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["a", "b"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(std::string({a}) == std::string({b}))", "requires": []}],
    raspiPythonTemplates: [{"code": "(str({a}) == str({b}))", "requires": []}],
    raspiCppImports: ["#include <string>", "#include <vector>", "#include <algorithm>", "#include <cctype>", "#include <cstdlib>", "#include <cstdio>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
