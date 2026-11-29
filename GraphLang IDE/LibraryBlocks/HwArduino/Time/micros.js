/**
 *  @author LuboJ
 *  @description Arduino micros() - Returns number of microseconds since board started running current program (overflows after ~70 minutes).
 *  C++: micros()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {unsigned long} time - output port
 */
HwArduino.Time.micros = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Time.micros",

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
        // time
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("time");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "unsigned long";
        port.userData.docString = "Microseconds since start, resolution 4 us on 16 MHz boards.";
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
        shape.attr({"rx":12,"ry":12,"cx":40,"cy":28,"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Circle");
        // Line
        shape = this.canvas.paper.path('M40,28L40,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M40,28L46,31');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'us');
        shape.attr({"x":64,"y":33,"text-anchor":"middle","text":"us","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Time');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Time","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'micros');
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

    docString: "<b>micros()</b> - HwArduino.Time.micros<br/>Returns number of microseconds since board started running current program (overflows after ~70 minutes).<ul><li><i>time</i> - Microseconds since start, resolution 4 us on 16 MHz boards.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: "time",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "micros()", "requires": []}],
    arduinoPythonTemplates: [{"code": "int(time.time() * 1000000)", "requires": []}],

    /**
     * @description Python imports needed by translateToPythonCode().
     * @returns {Array<string>}
     */
    translateToPythonCodeImport: function(){
        return ["import time"];
    },

    /**
     * @description C++ translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoCppTemplates.
     * @returns {string} C++ code
     */
    translateToCppCode: function(){
        return this.arduinoTranslate("cpp");
    },

    /**
     * @description Python translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoPythonTemplates.
     * @returns {string} python code (not indented)
     */
    translateToPythonCode: function(funcParams){
        return this.arduinoTranslate("python");
    },

});
