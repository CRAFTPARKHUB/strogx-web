import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget, withCSS } from "framer"
import hash from "@emotion/hash"

function getAlignmentIcon(alignmentBaseline: string) {
    switch (alignmentBaseline) {
        case "top":
            return "Text Top"
        case "center":
            return "Central"
        case "bottom":
            return "Hanging"
    }
}

interface Props {
    type: boolean
    height?: number
    width?: number
    cylinderHeight?: number
    flip: boolean
    alignmentBaseline: "top" | "center" | "bottom"
    startOffset: number
    color: string
}

/**
 * ARC TEXT FOR INSERT
 * By Adam and Benjamin
 *
 * @framerIntrinsicWidth 150
 * @framerIntrinsicHeight 150
 * @framerDisableUnlink
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
const Arc: React.ComponentType<Props> = withCSS(
    function Arc(props) {
        // Checks
        const isCanvas = RenderTarget.current() === RenderTarget.canvas

        // For Ellipse
        const isEllipse = !props.type
        const cylinder = isEllipse ? props.cylinderHeight / 2 : 0

        // Base arc path
        const path = createPath(props.flip, cylinder)

        // Unique IDs to avoid multiple instances on the canvas sharing a single path
        const id = `curve-${hash(path)}`

        // Alignment icon conversion
        const alignmentValue = getAlignmentIcon(props.alignmentBaseline)

        return (
            <svg
                className="transform-origin-center-center"
                style={{
                    width: "100%",
                    height: "100%",
                    transformOrigin: "center",
                }}
                viewBox={`0 0 100 100`}
                overflow="visible"
            >
                <path id={id} d={path} strokeWidth="none" fill="transparent" />

                <text>
                    <textPath
                        href={`#${id}`}
                        startOffset={props.startOffset}
                        dominantBaseline={alignmentValue}
                        style={{
                            letterSpacing: props.font.letterSpacing
                                ? props.font.letterSpacing
                                : 1.85,
                            ...props.font,
                            fill: props.color,
                        }}
                    >
                        {props.text}
                    </textPath>
                </text>
            </svg>
        )
    },
    // Work around a bug with framer-motion that calculates a px origin when animating SVG elements.
    [
        ".transform-origin-center-center { transform-origin: center center !important; }",
    ]
)

export default Arc

Arc.defaultProps = {
    height: 50,
    width: 50,
}

addPropertyControls(Arc, {
    text: {
        title: "Content",
        type: ControlType.String,
        defaultValue: "DESIGN SITES LIKE A PRO WITH FRAMER",
        displayTextArea: true,
    },
    type: {
        title: "Type",
        type: ControlType.Boolean,
        enabledTitle: "Circle",
        disabledTitle: "Ellipse",
        defaultValue: true,
    },
    cylinderHeight: {
        title: "Height",
        type: ControlType.Number,
        min: 0,
        max: 1000,
        displayStepper: true,
        hidden: (props) => props.type,
    },
    alignmentBaseline: {
        title: "Align",
        type: ControlType.Enum,
        options: ["top", "center", "bottom"],
        optionIcons: ["align-top", "align-middle", "align-bottom"],
        defaultValue: "bottom",
        displaySegmentedControl: true,
    },
    flip: {
        type: ControlType.Boolean,
        defaultValue: false,
        title: "Direction",
        enabledTitle: "CW",
        disabledTitle: "CCW",
    },
    startOffset: {
        title: "Offset",
        type: ControlType.Number,
        defaultValue: 0,
        max: 360,
        unit: "°",
        step: 0.5,
    },
    font: {
        type: ControlType.Font,
        title: "Font",
        controls: "extended",
        displayTextAlignment: false,
    },
    color: {
        title: "Color",
        type: ControlType.Color,
        defaultValue: "#999",
    },
})

/* Path creation method */
const createPath = (flip, cylinder) => {
    const cylinderTop = 50 - cylinder
    const cylinderBottom = 50 + cylinder
    return !flip
        ? `M 0 50 L 0 ${cylinderTop} A 1 1 0 0 1 100 ${cylinderTop} L 100 50 L 100 ${cylinderBottom} A 1 1 0 0 1 0 ${cylinderBottom} L 0 ${cylinderTop}`
        : `M 0 50 L 0 ${cylinderBottom} A 1 1 0 1 0 100 ${cylinderBottom} L 100 ${cylinderTop} A 1 1 0 1 0 0 ${cylinderTop} L 0 50`
}
