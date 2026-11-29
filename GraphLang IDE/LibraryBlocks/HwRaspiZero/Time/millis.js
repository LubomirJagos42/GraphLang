/**
 *  @author LuboJ
 *  @description millis()
 *  Returns milliseconds from monotonic clock (time since boot), use difference of two values to measure duration.
 *  C++: (int64_t)std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now().time_since_epoch()).count()
 *  python: int(time.monotonic() * 1000)
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {int64_t} ms - output port, Milliseconds.
 */
HwRaspiZero.Time.millis = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Time.millis",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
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
        // ms
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("ms");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int64_t";
        port.userData.docString = "Milliseconds.";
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

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":12,"ry":12,"cx":50,"cy":29,"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Circle");
        // Line
        shape = this.canvas.paper.path('M50,19L50,22');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M50,36L50,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"ms");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"ms","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"Time");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Time","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"millis");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"millis","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>millis()</b> - HwRaspiZero.Time.millis<br/>Returns milliseconds from monotonic clock (time since boot), use difference of two values to measure duration.<ul><li><i>ms</i> (output) - Milliseconds.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: [],
    raspiOptionalInputs: [],
    raspiOutput: "ms",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(int64_t)std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now().time_since_epoch()).count()", "requires": []}],
    raspiPythonTemplates: [{"code": "int(time.monotonic() * 1000)", "requires": []}],
    raspiCppImports: ["#include <unistd.h>", "#include <chrono>", "#include <ctime>", "#include <cstdint>", "#include <string>"],
    raspiPythonImports: ["import time"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
