/**
 *  @author LuboJ
 *  @description Arduino analogReference() - Configures reference voltage used for analog input (see HwArduino.IO.Constants.AnalogReference, values are board specific).
 *  C++: analogReference(type)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} type - input port
 */
HwArduino.IO.Analog.analogReference = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Analog.analogReference",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // type
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("type");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Reference name (AnalogReference selector): AVR DEFAULT/INTERNAL/EXTERNAL, SAMD/STM32 AR_DEFAULT...";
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
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'Vref');
        shape.attr({"x":50,"y":25,"text-anchor":"middle","text":"Vref","font-size":13,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Line
        shape = this.canvas.paper.path('M30,35L70,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M30,39L70,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Analog');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Analog","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'reference');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"reference","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>analogReference(type)</b> - HwArduino.IO.Analog.analogReference<br/>Configures reference voltage used for analog input (see HwArduino.IO.Constants.AnalogReference, values are board specific).<ul><li><i>type</i> - Reference name (AnalogReference selector): AVR DEFAULT/INTERNAL/EXTERNAL, SAMD/STM32 AR_DEFAULT...</li></ul><i>Tip:</i> Never apply voltage to AREF when internal reference is selected.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["type"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "analogReference({type})", "requires": []}],
    arduinoPythonTemplates: null,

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
