/**
 *  @author LuboJ
 *  @description Arduino detachInterrupt() - Turns off interrupt attached on digital pin.
 *  C++: detachInterrupt(digitalPinToInterrupt(pin))
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 */
HwArduino.Interrupts.detachInterrupt = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Interrupts.detachInterrupt",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // pin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("pin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Pin used in attachInterrupt.";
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

        // Rectangle
        shape = this.canvas.paper.path('M42,15L32,31L40,31L36,43L52,25L44,25L48,15Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3EC24","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M56,22L70,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#C0392B","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M70,22L56,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#C0392B","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Interrupt');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Interrupt","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'detach');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"detach","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AexdB3hUVdp+hyQIiFHYVUEFgpSIioK/68KuytI7hA4iLizLriCC4IpSpUp5kFXhpwu4sD8WFkKJSEfKIyJYEAtlAelNOiIlmf++J3MmN5Mpd+7cSUjy5cm5p37fOfed+97Tzy3glj9BQBC4aREoAPkTBASBmxYBIehN+9NIwQQBQAgqT4EgcBMjIATNuR9HchYEQiIgBA0JkSQQBHIOASFozmEvOQsCIRHI0wStWrUqxOR9DEI+5bk4QZ4maC7+XaTo0UUg12jPFwT96quvICbvYZBrWBZBQfMFQSPAR0QFgRxFQAiao/BL5oJAcASEoMHxkVhBIEcRyIMEzVE8JXNBwFEEhKCOwinKBAFnERCCOounaBMEHEVACOoonKJMEHAWASGos3jmc21y+04jIASNENGUlBQULlwYf/3rX21rOnLkCN58801cunTJto6bSfDKlSuYNm0adu7ceTMVK1eWRQiawz8bSdmlSxesWLEih0viXPaTJ0/GgAEDcP36deeU5lNNQtB8+sPLbecOBISgueN3klLmUwSsEzSfAmTnttkv/c1vfoPPPvsM//znP1GyZEnVT6VNP/to1MsF/GXKlMHGjRuVufPOOzP1ZS9cuICBAwd65ePj49GjRw+cOHGC4l7D/m+9evWwYMEClCpVSuX1/PPP49SpU2B4165dMX36dBQvXhy33norxowZgy+++AIsI/u+XkUeB8MYx/IxiDb9lHv77be95bn//vsxZcoUb1OWzXXmN2jQIPzyyy/4wx/+gIoVK+L48eNUI8YGAkJQG6BZEbl27ZoiEx9gPrC0SUb2zYYMGQK3242EhARMnTpVPcR8kGfNmoW///3vSv3BgwdRs2ZNTJgwAY0aNcK//vUvdOvWDfPmzUOdOnXAeJXQc9m6dStefPFF/OUvf8H48eMVMTl4xejk5GSMHDkSQ4cOxeuvv44aNWogNjaWUWEZkpPyzzzzDGbPno177rkHffv2xcsvv4wbN26gUKFC4L22a9dO6WeeEydOxO233x5WPpI4AwEhaAYWjrr4wNKsXr0aL7zwAjp37owlS5YgMTERa9aswZkzZ1CsWDE0bNgQd999tzJNmzbF7373O5C8fLB/+OEHzJ07F++++y7atGmjRnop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",

    jsonDocument: [],

    docString: "<b>detachInterrupt(pin)</b> - HwArduino.Interrupts.detachInterrupt<br/>Turns off interrupt attached on digital pin.<ul><li><i>pin</i> - Pin used in attachInterrupt.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "detachInterrupt(digitalPinToInterrupt({pin}))", "requires": []}],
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
