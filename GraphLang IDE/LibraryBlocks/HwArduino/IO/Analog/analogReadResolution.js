/**
 *  @author LuboJ
 *  @description Arduino analogReadResolution() - Sets size in bits of value returned by analogRead() (SAMD, Due, STM32, Renesas boards, not AVR).
 *  C++: analogReadResolution(bits)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} bits - input port
 */
HwArduino.IO.Analog.analogReadResolution = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Analog.analogReadResolution",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // bits
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("bits");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Resolution 1..32 bits, hardware usually 10 or 12.";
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

        // Line
        shape = this.canvas.paper.path('M28,40L28,34L34,34L34,28L40,28L40,22L46,22L46,16L52,16');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M57,29L72,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M68,25L72,29L68,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Analog');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Analog","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'readRes');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"readRes","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>analogReadResolution(bits)</b> - HwArduino.IO.Analog.analogReadResolution<br/>Sets size in bits of value returned by analogRead() (SAMD, Due, STM32, Renesas boards, not AVR).<ul><li><i>bits</i> - Resolution 1..32 bits, hardware usually 10 or 12.</li></ul><i>Tip:</i> Not available on AVR (Uno, Nano).<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["bits"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "analogReadResolution({bits})", "requires": []}],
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
