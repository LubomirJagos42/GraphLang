/**
 *  @author LuboJ
 *  @description micros()
 *  Returns microseconds from monotonic clock (time since boot).
 *  C++: (int64_t)std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::steady_clock::now().time_since_epoch()).count()
 *  python: int(time.monotonic() * 1000000)
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {int64_t} us - output port, Microseconds.
 */
HwRaspiZero.Time.micros = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Time.micros",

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
        // us
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("us");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int64_t";
        port.userData.docString = "Microseconds.";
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
        shape = this.canvas.paper.text(0,0,"us");
        shape.attr({"x":50,"y":29,"text-anchor":"middle","text":"us","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"Time");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Time","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"micros");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"micros","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>micros()</b> - HwRaspiZero.Time.micros<br/>Returns microseconds from monotonic clock (time since boot).<ul><li><i>us</i> (output) - Microseconds.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: [],
    raspiOptionalInputs: [],
    raspiOutput: "us",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(int64_t)std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::steady_clock::now().time_since_epoch()).count()", "requires": []}],
    raspiPythonTemplates: [{"code": "int(time.monotonic() * 1000000)", "requires": []}],
    raspiCppImports: ["#include <unistd.h>", "#include <chrono>", "#include <ctime>", "#include <cstdint>", "#include <string>"],
    raspiPythonImports: ["import time"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
