/**
 *  @author LuboJ
 *  @description close(fd)
 *  Closes SPI device handle.
 *  C++: graphlangSpiClose({fd})
 *  python: graphlang_spi_close({fd})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} fd - input port, SPI device handle from SPI.open.
 */
HwRaspiZero.SPI.close = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.SPI.close",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // fd
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("fd");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "SPI device handle from SPI.open.";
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
        shape = this.canvas.paper.path('M42,17L62,17L62,41L42,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M33,20L42,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M33,26L42,26');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M33,32L42,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M33,38L42,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"SPI");
        shape.attr({"x":52,"y":29,"text-anchor":"middle","text":"SPI","font-size":8,"stroke":"none","fill":"#FFFFFF","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"SPI");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"SPI","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"close");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"close","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydC5iM5d/Hv+OQRI7JYTeLWCJZxyT1/+eQpJw2eUuuIuHtQEX8heScDSXsm0O5XKVyWP+1/vt6nS9ZEilCrVXsWqtyCllclp33+d67zzQ7ZsYz69mZZ2Z+Xd3P/Tz3+fnc853ffbJTDPKfEBACliUgArVs10jDhAAgApVPgRCwMAERqIU7R5omBESggfsMSM1C4IYERKA3RCQJhEDgCIhAA8deahYCNyQQ0gKNiYmxiwt9Bjf8lAdxgpAWaBD3izS9aAkETelhIdAffvgB4kKPQdCo7CYaGhYCvQk+klUIBJSACDSg+KVyIeCdgAjUOx+JFQIBJRCCAg0oT6lcCJhKQARqKk4pTAiYS0AEai5PKU0ImEpABGoqTilMCJhLQARqLs8wL01e32wCIlCziZpUnt1uR0pKCtq1a4cyZcqgdOnSKFeuHNq3b6/CGe9cFQ9iVK5cWaVjWldXp04djB49GufPn3fOhgEDBqg8ycnJBcLlwRoEilmjGdIKZwJXr17FmDFj0LFjR3z33Xfo0qUL+vfvj8ceewy7du1S4dOmTQPTOefjPUXat29flZ556Pr06cMozJw5Ex06dEBWVpZ6lov1CYhALdhHu3fvxpw5c/DII48gMzMTy5Ytw9y5c5V/6NAhPPjgg5g4cSK2bNlyXesbNmyohMj0ulu4cCEOHjwICnffvn1ISkq6Lp8EWJOACNSC/cKh7ZUrV/DKK6+gfPnyBVpYtWpVjBgxAhziLl26VPkFEnh4KFmyJF544QWUKFEC69atw+XLlz2klGArETAuUCu1OkzacubMGbdv2qhRI0RGRuLcuXO4ePGi2zTuAjkvveWWW5Cdne12eOwuj4QFloAINLD83dbetm1bUEi0oBzKZmRkFLCUERERSEtLAy0oF5DcFuImMDU1VQm6cePGKFu2rJsUEmQ1AiJQq/WI1p5WrVphwoQJyMnJwZQpU9CgQQNUqVIFXbt2xcqVK5Xl1JIZ/p/D2YSEBLz11ltK+D179jScVxIGloAINLD83dZus9kwdOhQ7N27Vy3scP7IYen69evBFdlq1aph2LBhaqjqWsDWrVuVmDmc1V3FihXx3HPPqS2WuLg4tGnTxjWbPFuUgAjUoh3DZkVHR2P+/Pn4888/ceDAAcyePRvNmjVjFOLj4zFq1Kjr5pLutllefvllLFmyBOnp6Rg0aBBsNpsqQy7WJyACtX4foXjx4uBBAx4q2LZtGzZv3owKFSpgxYoV+OWXXwq8gbttlhkzZoDD2kqVKhVIKw/WJyACtVgf8RBBkyZN0KNHD49bIa1bt8bAgQPxp2ZZf/31V4u9gTTHTAIiUDNpmlAWV1e597ljxw54Eh/3QHlkj3NMzkdNqFaKsCgBEajFOobi5Imfs2fPqoUiWlTnJlKcGzZswFdffYUWLVqgfv36ztFybzaBAJcnAg1wB7irnid+XnrpJXC+WbduXTRv3hyDBw9WB9u55cLtFlra6dOny36mO4AhFCYCtWBncltl1qxZ+Prrr9G5c2dkZGRg8eLFaiWWzX377bfB87r33XcfH8WFMAERqEU712azoWXLlupgwqlTp3Dp0iXleOh97Nix6p+eOTe9adOmOH36tDpnS+vqHOftngfpWTb/xYy3dBIXGAIi0MBwl1qFgCECYS1QQ4QkkRAIIAERaADhS9VC4EYERKA3IiTxQiCABLwKtEaNGv0C2DapWgiEPQGvArXZbJ9GRETsE6GG/efEdABSoDECXgWaX8S9ItR8EuIJAT8TMCJQ3FpHHScToRZx53AvMxhcEWOQ4p0IGBJoncX/hxr/ikOp2tHMKkIlBXFCwA8EDAkU13JR/rFY3L1oDaqPnCZC9UPHSBVCgAQMCTT3ai7sV68hV/PLd+yB2guSUX34VJSqVY9luFpUhokTAkLABAKGBGrXLKj9mh20pPTt2nO5jj1Re95/UO3NKSJUEzpCihAC7ggYE6hmOe35FpS+3em5XPvuiJqbhKqvT8ItUWJR3UGWMCFQWALGBJqrDXFpQfN9e76PfJ/P5dr1QK05iag6hEKty/aooW9UVJS9QYMG9piYGL87NsIfjn8xz4zVV3+0VeoILgLGBKpZT1rOXM2n4z0d7+l4T6fuNdFCGw0HF4aQaa28SIgRMCZQzXrSSto139lqOj+f3/BvHB3SEyfmvIMrR9Vfmttvt9v7Z2Rk2FJTU2179uzxu/NXX33++efgz//drPNXe6We4CFgTKCa5bQ7zTtpLfXnc5owM9/QhBk/Dlcy/xZmVlZW4+PHjy8KHhTSUiFgPQLFjDSJltKurdzaaUHz/fObEnFseC+c+ni8Jkz1px+VxRRhGiEqaYSAMQLGBKpZ0Nx8C3p+8yocG/k0Ts2fgCvHRJjGMEuqMCBQJK9oTKDaws+FLUnIevu/cHrhROSIMIukM6RQIeBKwJBAj495Fqc/nYScrMPML0NZUhAnBPxAwJBARZh+6AmpQgi4IWBEoGIx3YCTICHgDwJeBcp9TFmVZTeIEwKBIeBVoLKPGZhOkVqFgE7Aq0D1ROJ7JxCIs7jz5s0rcHopISGhQCP5o707d+4skMb5pNO4ceMc6XnPuLVr16JVq1aOcLkJPAERaOD7wOcWUJyuQuIP/LqK1FvB3bt3B4XpLY3EBZ6ACNSEPvDnWVz+hkqjRo1Uq2kh+a9oEhMT1fNdd90FWk71kH/JycnBggULwHR0/An8EydOqNjg+PEl1dSwvYhAg7jrtTUC1fo1a9aAouOvolWpUkWFebpQ1Onp6SqaP7LkaolVhFwsQ0AEapmuMNaQkydPIjs7WyXmMJXzRj506tRJWcnx48fz0aOjIGvVqqXiL1y4AApWPcjFkgREoJbsFs+NoqBWrVoFDl2Z6s477wTnpAx3Hd4ynlaVPwbMRSA6pmUe5t+4cSOTiLMwARGohTvHU9Pi4+PVauvhw+ropUqmC9HIwg8tMC0ty1GZ5WJZAoEVqGWxBEfDYmNj1bCWi0C0iGx1mzZtlHh5T8dwxnOBSHdt27ZFcnIyo8VZnIAI1OId5No8WkgOVVNSUsAVXcbTEorgSCL0nAg0yPqUi0S0imXKlEHXrl1V67nwQ8upHuQSUgREoEHWnbSWmZmZqtUUJq2pvvDDwO3bt8vKLEGEiBOBBmFHcu7JVVvnptOqcq7JxR/ncI/3EhEUBESgJnRTIM7i8kSQvuhDn9aU1lV/Hd4zjI73erg7n6JmGdxLdRW+u/QS5j8CIlD/sZaahIDPBESgPiO7PoM/z+JeX7uEhDIBEWgo9668mzUJ+NAqEagPsCSpEPA3ARGov4lLfULABwIiUB9gSVIh4G8CIlB/E5f6hIAPBESgPsAyklTSCAEzCYhAzaQpZQkBkwmIQE0GKsUJATMJiEDNpCllCQGTCYhATQAaiLO4JjQ75Irw1wtFRER8HBkZWc8f9YlA/UFZ6gg1AoPsdnuaJtT/KWqhikBN+OjIWVwTIAZnEYOLWqheBVqjRo1+wclNWi0E/EqgyITqVaA2m+1TzYzvE6H6tbOlsuAlYLpQvQo0n9O9FhBqflPEEwJBQcA0oRoRKOrXL0cqIlRSECcEjBO4aaEaEuj6NR0wfVpz1I8WoRrvG0kpBBwECi3UYo4ivN3k2vF0bE2s/9/2mP5eUxGqN1Y3Ece/0BcM7iZeMdyz+ixUQwLNvXYNeS4XT/W4C2tX/xNxU2IQXU8sahh84uQVzSdgWKiGBArNgua5XOT5djytCXVd0j8QN5lCvZ2vIHNUUhAXtgQ2r2mHPr2jfHn/GwrVkEDt13KhXG6+7/Tcq1sE1v77YcRNvA/RdUWovvSOpA0tArVqlsaksfdiU/I/0efpmr68nEehGhIo7HaH5VQW1M1zr26RmlAfQtyEgkKNioqyN2jQwB4TE+N35wshSRu8BPz92fJIKn+kWbvmbZg0RhPqf/6BPr1uTqiGBJqrWUyjzq5ZWUATtMe3kAghEJoEXDVCLdhpzAr/ujAkUE9WU4Xnf2usSDyGzrEpGPnufqT9coFN2q81rn9GRoYtNTXVtmfPHr87NkJc6BPw92fLI9F8LaSnZ2Ps5ANo33UrvliR9zs6HvMUjPjYZrNFZ2Vl/fexY8cOMcqQQNX8U7OiytcspPLzn5ev0oTZaxtGjteE+esFlqmEqVXS+Pjx44sYIE4IhAOBI0cuYAyF2f3mhanzMiRQZ0sJTaDQvilWrMrC472/wb8mHECaCFPnKX4YE+gQuw1frjzmC4HrLKZrZkMCzXXaB12elIXOz2jCnPQT0g6LxXQFKs9CwACBGwpTL8OQQGkxE1b/hi7PfYtRk1Nx6HA288tQlhQK7dxnnDFjBkqXLq3co48+igsX1Jeg+8QSGmwEDAtTfzFDAu3SdxdGTRVh6tDEFwI+EvBZmHr5hgR66IhYTB2Y+ELABwKFFqZehxGBylBWpyW+EDBG4KaFqVfjVaDcx5TtEh1V4fxr2gJbQkICmjdvruaVnF+WK1cOPXv2xK5du6Ax9qlgpt+3bx/69u2LO+64Q5VZpkwZtGzZEqyH9bkr8Pfff8fIkSNRp04dlUdvR/v27bFu3TqP7Th//jxGjx6NmjVrOvLxXebNm4dLly65qyoIwoqsiaYJU2+hV4HKPqaOqXD+uXPnlBD5Zzl/+uknRyE5OTlYs2YNHn74YXz00UcexeHIkH/DfKNGjUKrVq2wYsUKZGerqQdyta2v/fv3g/U8+eST+OOPP/Jz5Hnff/89WrRooer67bff8gK1K8vbvn07unXrhg8++OC6dqSmpqJ169aYOXMmTp48qeXI+5/v8vrrr6NDhw7QvsDzAsP7arowdZxeBaonEt93AlevXsXYsWOVdfKW+5133gFF4i2NHhcfH49Zs2bpj279zZs348UXX3Ss/rIdH374IU6fPg2bzYZPPvkEtIpcHV68eDGKFcv7CIwfPx47d+50lMkvl1dffRVHjhxxhLneUPhDhgwJZ0taZMLUWef1jv4kvmkEDh48iOXLlzvK6927t7I2FEZiYiIqVKig4q5cuQIKhUNXFeDhkp6eriygHt2kSRMlqIsXL6pyBw4cqEdh48aNykIz4NSpU9ixYwdv1RC1du3aKFmyJIoXL66se2xsrIpjO5YtW6bueeGwd9u2bbxVbWWb2XaKe+7cuQ5hb9iwAT/++KNKF0aXeTaXI3lF9e4i0CIi+8033+Ds2bOq9Pr16yMuLg6VKlVSwuD+JueQHCIuWbIE77//vrJuKrGHC0WmTTlUbLVq1cB8jRs3VvlY7vTp05XgVALt8sUXX+Dy5ctKjGXLltVCAIq5Xbt2ati6cOFCHD16FIsWLVIWkPNJ7sEyIb8skpOTeavcG2+8gU6dOqm2U9z9+vVDr169VByF/e2336r7cLlow/rB+lnZon7n0BNoURMzWP7u3bsdKWNiYlClShXHs/btqwS7evVqJary5cs74jzdsbR8PAAABFpJREFUbNmyxRHFeWFUVMF/GEzhcP6pJ6IFp7WjeLkQpIfT37t3L1577TU0atRItYuLR1xEYhwd57b6lwGfx40bp6wvF5bobrvtNixdupRRyoWhBVXv7Y+LCLSIKHMBRi+6RIkSytLpz4Xxncvjqi3LdC3n9ttvdwRx7snFI34ZjBkzBk899ZQjzvmGlpMLVdHR0Vi1apVzlNxbgIAItIg6gRZNL5oWiYLRnwvjO1tZT+X99ddfjqIpYH0BiHk/++wzHDp0SG21VK9e3ZFOv+EXAC3liRMn9CCHP3v2bMcwmIJ2dRwuOxLLjakERKCm4vy7sHvuucfx8PPPP+PMmTOOZ95wQYYLPdzCyMjIAOd9DPfknMvjfJR5nNNSYBwy62Gc93K/VX+mHxkZiXfffReHDx9WC0vcquGeJuPoMjMzVfitt96KypUrM0g5rgyzfPUgF78SEIEWEW7O+/SVWs4HR4wYoURKIXLORqGkpaWpQwA9evRQcd6awj1TfR7L+WKfPn3AAwssj+IfPnw4Vq5c6Sji2WefBYW2adMmcM7IuePdd98NrgYzEeemXbp0Aa0j4xlWqlQpNdek9WX7GUbHcqdMmaL2XXkQYu3ataAVZpnMyxVfpoNcTCdQzPQSpUBFgBZMX+lkABdVIiIilFjuv//+AvuLzz//fAGLxfSurl69euDhAD2cCz08sECBsNz58+frUXj88cfxxBNPqGem4cotH7jwwy8GfRjLvc6kpCS1usv4Bx54APriEw8vNGzYkMHKvffee+rkEleEu3fvDn2FunPnznjooYdUGrmYT0AEaj5TVSKt0MSJE8EtFRXg4fLMM89gwIABHmL/DuZiD1dehw4d+negmztu3XBOSOvGaAqKBxx0sfGLgiJkPLdrKDymq1u3rjpNxHA+01ovWLDA6xcHy+QJJD0P84kzl4AI1FyeBUrj4gyHh/z9UH6Y9UguILVp00YNSSkCrsrqcd585ps6dao6oMBVWT0fF4N4lO/LL79EYmIiKlasWKAYnqNNSUkBTxQ5t4OJeDZ38uTJ4KEEpmOY7po1awYe63vzzTfVkFYPp3gZxrmpax49jfjmEBCBmsPRYyk8scPTOtwX1Vc/uT/J0z4cHjLeOfOwYcMcK6ac29ECOsfTkvKAAldleUqIZXJVd+vWreiuDT1dy9Pz0soNGjQIzu1g3gMHDoBic11Q0vMxnALmwhLT0/GAA8MYp6cTv2gIGBZo0VQvpQoBIeCNgAjUGx2JEwIBJiACDXAHSPVCwBsBEag3OhInBAJMQAQa4A4wUr2kCV8CItDw7Xt58yAgIAINgk6SJoYvARFo+Pa9vHkQEAgLgTZt2hTiQo+BP/QV6DrCQqCBhiz1C4HCEghpge4JwG+SSp3yO7CFFaO7fCEtUHcvLGFCIJgIiECDqbekrWFHIJwFGnadLS8cfAREoMHXZ9LiMCIgAg2jzpZXDT4CItDg6zNpcRgR+H8AAAD//xPTe5IAAAAGSURBVAMAuxOP4+dpiJoAAAAASUVORK5CYII=",

    jsonDocument: [],

    docString: "<b>close(fd)</b> - HwRaspiZero.SPI.close<br/>Closes SPI device handle.<ul><li><i>fd</i> - SPI device handle from SPI.open.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["fd"],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "graphlangSpiClose({fd})", "requires": []}],
    raspiPythonTemplates: [{"code": "graphlang_spi_close({fd})", "requires": []}],
    raspiCppImports: ["#include <linux/spi/spidev.h>", "#include <sys/ioctl.h>", "#include <fcntl.h>", "#include <unistd.h>", "#include <vector>", "#include <map>", "#include <string>", "#include <cstring>", "#include <cstdint>", "#include <cstdio>"],
    raspiPythonImports: ["import os", "import sys", "import fcntl", "import struct", "import ctypes"],
    raspiCppHelper: "//GraphLang HwRaspiZero SPI helpers - Linux spidev (/dev/spidev0.0), no external library\nstatic std::map<int, uint32_t> graphlangSpiSpeedHz;\nstatic int graphlangSpiOpen(const std::string& device, int speedHz, int mode){\n    int fd = open(device.c_str(), O_RDWR | O_CLOEXEC);\n    if (fd < 0){ perror((\"GraphLang SPI open \" + device).c_str()); return -1; }\n    uint8_t spiMode = (uint8_t)(mode & 3);\n    uint8_t bitsPerWord = 8;\n    uint32_t speed = (uint32_t)speedHz;\n    if (ioctl(fd, SPI_IOC_WR_MODE, &spiMode) < 0 || ioctl(fd, SPI_IOC_WR_BITS_PER_WORD, &bitsPerWord) < 0 || ioctl(fd, SPI_IOC_WR_MAX_SPEED_HZ, &speed) < 0){\n        perror(\"GraphLang SPI configure\"); close(fd); return -1;\n    }\n    graphlangSpiSpeedHz[fd] = speed;\n    return fd;\n}\nstatic std::vector<int> graphlangSpiTransfer(int fd, const std::vector<int>& txData){\n    std::vector<int> result;\n    if (fd < 0 || txData.empty()) return result;\n    std::vector<uint8_t> txBytes, rxBytes(txData.size(), 0);\n    for (int value : txData) txBytes.push_back((uint8_t)(value & 0xFF));\n    struct spi_ioc_transfer transfer;\n    std::memset(&transfer, 0, sizeof(transfer));\n    transfer.tx_buf = (uint64_t)(uintptr_t)txBytes.data();\n    transfer.rx_buf = (uint64_t)(uintptr_t)rxBytes.data();\n    transfer.len = (uint32_t)txBytes.size();\n    transfer.speed_hz = graphlangSpiSpeedHz[fd];\n    transfer.bits_per_word = 8;\n    if (ioctl(fd, SPI_IOC_MESSAGE(1), &transfer) < 0){ perror(\"GraphLang SPI transfer\"); return result; }\n    for (uint8_t value : rxBytes) result.push_back(value);\n    return result;\n}\nstatic void graphlangSpiClose(int fd){\n    if (fd >= 0){ graphlangSpiSpeedHz.erase(fd); close(fd); }\n}\n",
    raspiPythonHelper: "# GraphLang HwRaspiZero SPI helpers - Linux spidev by fcntl.ioctl, no external module (spidev not needed)\n_graphlang_spi_speed_hz = {}\n_GRAPHLANG_SPI_IOC_WR_MODE = 0x40016B01\n_GRAPHLANG_SPI_IOC_WR_BITS_PER_WORD = 0x40016B03\n_GRAPHLANG_SPI_IOC_WR_MAX_SPEED_HZ = 0x40046B04\n_GRAPHLANG_SPI_IOC_MESSAGE_1 = 0x40206B00               # _IOW('k', 0, char[32]), one struct spi_ioc_transfer\n\ndef graphlang_spi_open(device, speed_hz, mode):\n    try:\n        fd = os.open(device, os.O_RDWR)\n    except OSError as e:\n        print(\"GraphLang SPI open\", device, e, file=sys.stderr)\n        return -1\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_MODE, struct.pack(\"B\", int(mode) & 3))\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_BITS_PER_WORD, struct.pack(\"B\", 8))\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_WR_MAX_SPEED_HZ, struct.pack(\"<I\", int(speed_hz)))\n    except OSError as e:\n        print(\"GraphLang SPI configure\", e, file=sys.stderr)\n        os.close(fd)\n        return -1\n    _graphlang_spi_speed_hz[fd] = int(speed_hz)\n    return fd\n\ndef graphlang_spi_transfer(fd, tx_data):\n    if fd is None or fd < 0 or len(tx_data) == 0:\n        return []\n    length = len(tx_data)\n    tx_buffer = ctypes.create_string_buffer(bytes([int(v) & 0xFF for v in tx_data]), length)\n    rx_buffer = ctypes.create_string_buffer(length)\n    transfer = struct.pack(\"<QQIIHBBBBBB\", ctypes.addressof(tx_buffer), ctypes.addressof(rx_buffer), length,\n                           _graphlang_spi_speed_hz.get(fd, 500000), 0, 8, 0, 0, 0, 0, 0)\n    try:\n        fcntl.ioctl(fd, _GRAPHLANG_SPI_IOC_MESSAGE_1, transfer)\n    except OSError as e:\n        print(\"GraphLang SPI transfer\", e, file=sys.stderr)\n        return []\n    return list(rx_buffer.raw[:length])\n\ndef graphlang_spi_close(fd):\n    if fd is not None and fd >= 0:\n        _graphlang_spi_speed_hz.pop(fd, None)\n        os.close(fd)\n",

});
