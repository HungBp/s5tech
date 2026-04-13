import { useRef, useState } from "react";
import { useClickOutside } from "../hooks/useClickOutside";

function Amount({ title, data, selected, onSelected, value, disabled, onAmountChange }) {
    const ref = useRef(null);
    const [open, setOpen] = useState(false);
    const tokenImageUrlBase = 'https://raw.githubusercontent.com/Switcheo/token-icons/refs/heads/main/tokens/';

    useClickOutside(ref, () => setOpen(false));

    const handleOnOpenList = () => setOpen(true);
    const handleOnSelectItem = item => {
        if (onSelected && typeof onSelected === 'function') onSelected(item);
    };
    const handleOnAmountChange = value => {
        if (onAmountChange && typeof onAmountChange === 'function') onAmountChange(value);
    };
    
    return (
        <div>
            <h4
                style={{
                    margin: 0
                }}
            >
                {title}
            </h4>
            
            
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10
                }}
            >
                <div
                    onClick={() => handleOnOpenList()}
                    style={{
                        position: 'relative',
                        cursor: 'pointer'
                    }}
                >
                    <div
                        ref={ref}
                        style={{
                            visibility: open ? 'hidden' : 'visible',
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '5px 10px',
                            border: '1px solid white',
                            width: '120px'
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 5,
                            }}
                        >
                            <img
                                src={selected ? `${tokenImageUrlBase}${selected.currency}.svg` : null}
                            />
                            <span>{selected?.currency || ''}</span>
                        </div>

                        <span>▼</span>
                    </div>

                    {open && (
                        <ul
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                padding: 0,
                                maxHeight: 200,
                                overflow: 'scroll',
                                margin: 0,
                                backgroundColor: 'white',
                                border: '1px solid lightgrey',
                                borderRadius: 5,
                                zIndex: 1,
                                width: 'max-content',
                            }}
                        >
                            {data.map((item, index) => (
                                <li
                                    key={item.currency + index}
                                    value={item.currency}
                                    onClick={() => handleOnSelectItem(item)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 5,
                                        listStyle: 'none',
                                        cursor: 'pointer',
                                        backgroundColor: item.currency === selected.currency && item.price === selected.price ? 'lightgrey' : 'white',
                                        padding: '5px 10px'
                                    }}
                                >
                                    <img
                                        src={`${tokenImageUrlBase}${item.currency}.svg`}
                                    />
                                    <span>{item.currency}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <input
                    name="amount"
                    type="number"
                    placeholder="Enter amount"
                    value={value}
                    disabled={disabled}
                    onChange={event => handleOnAmountChange(event.target.value)}
                    style={{
                        backgroundColor: 'lightgrey',
                        border: 'none',
                        borderRadius: 5,
                        padding: '5px 10px',
                        color: 'black',
                        fontSize: '15px',
                        height: 'fit-content',
                    }}
                />
            </div>
        </div>
    );
}

export default Amount;