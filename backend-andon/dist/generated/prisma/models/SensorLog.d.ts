import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SensorLogModel = runtime.Types.Result.DefaultSelection<Prisma.$SensorLogPayload>;
export type AggregateSensorLog = {
    _count: SensorLogCountAggregateOutputType | null;
    _avg: SensorLogAvgAggregateOutputType | null;
    _sum: SensorLogSumAggregateOutputType | null;
    _min: SensorLogMinAggregateOutputType | null;
    _max: SensorLogMaxAggregateOutputType | null;
};
export type SensorLogAvgAggregateOutputType = {
    id: number | null;
    airTempK: number | null;
    machineTempK: number | null;
    toolWear: number | null;
};
export type SensorLogSumAggregateOutputType = {
    id: number | null;
    airTempK: number | null;
    machineTempK: number | null;
    toolWear: number | null;
};
export type SensorLogMinAggregateOutputType = {
    id: number | null;
    airTempK: number | null;
    machineTempK: number | null;
    toolWear: number | null;
    createdAt: Date | null;
};
export type SensorLogMaxAggregateOutputType = {
    id: number | null;
    airTempK: number | null;
    machineTempK: number | null;
    toolWear: number | null;
    createdAt: Date | null;
};
export type SensorLogCountAggregateOutputType = {
    id: number;
    airTempK: number;
    machineTempK: number;
    toolWear: number;
    createdAt: number;
    _all: number;
};
export type SensorLogAvgAggregateInputType = {
    id?: true;
    airTempK?: true;
    machineTempK?: true;
    toolWear?: true;
};
export type SensorLogSumAggregateInputType = {
    id?: true;
    airTempK?: true;
    machineTempK?: true;
    toolWear?: true;
};
export type SensorLogMinAggregateInputType = {
    id?: true;
    airTempK?: true;
    machineTempK?: true;
    toolWear?: true;
    createdAt?: true;
};
export type SensorLogMaxAggregateInputType = {
    id?: true;
    airTempK?: true;
    machineTempK?: true;
    toolWear?: true;
    createdAt?: true;
};
export type SensorLogCountAggregateInputType = {
    id?: true;
    airTempK?: true;
    machineTempK?: true;
    toolWear?: true;
    createdAt?: true;
    _all?: true;
};
export type SensorLogAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SensorLogWhereInput;
    orderBy?: Prisma.SensorLogOrderByWithRelationInput | Prisma.SensorLogOrderByWithRelationInput[];
    cursor?: Prisma.SensorLogWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SensorLogCountAggregateInputType;
    _avg?: SensorLogAvgAggregateInputType;
    _sum?: SensorLogSumAggregateInputType;
    _min?: SensorLogMinAggregateInputType;
    _max?: SensorLogMaxAggregateInputType;
};
export type GetSensorLogAggregateType<T extends SensorLogAggregateArgs> = {
    [P in keyof T & keyof AggregateSensorLog]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSensorLog[P]> : Prisma.GetScalarType<T[P], AggregateSensorLog[P]>;
};
export type SensorLogGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SensorLogWhereInput;
    orderBy?: Prisma.SensorLogOrderByWithAggregationInput | Prisma.SensorLogOrderByWithAggregationInput[];
    by: Prisma.SensorLogScalarFieldEnum[] | Prisma.SensorLogScalarFieldEnum;
    having?: Prisma.SensorLogScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SensorLogCountAggregateInputType | true;
    _avg?: SensorLogAvgAggregateInputType;
    _sum?: SensorLogSumAggregateInputType;
    _min?: SensorLogMinAggregateInputType;
    _max?: SensorLogMaxAggregateInputType;
};
export type SensorLogGroupByOutputType = {
    id: number;
    airTempK: number | null;
    machineTempK: number | null;
    toolWear: number;
    createdAt: Date;
    _count: SensorLogCountAggregateOutputType | null;
    _avg: SensorLogAvgAggregateOutputType | null;
    _sum: SensorLogSumAggregateOutputType | null;
    _min: SensorLogMinAggregateOutputType | null;
    _max: SensorLogMaxAggregateOutputType | null;
};
type GetSensorLogGroupByPayload<T extends SensorLogGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SensorLogGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SensorLogGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SensorLogGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SensorLogGroupByOutputType[P]>;
}>>;
export type SensorLogWhereInput = {
    AND?: Prisma.SensorLogWhereInput | Prisma.SensorLogWhereInput[];
    OR?: Prisma.SensorLogWhereInput[];
    NOT?: Prisma.SensorLogWhereInput | Prisma.SensorLogWhereInput[];
    id?: Prisma.IntFilter<"SensorLog"> | number;
    airTempK?: Prisma.FloatNullableFilter<"SensorLog"> | number | null;
    machineTempK?: Prisma.FloatNullableFilter<"SensorLog"> | number | null;
    toolWear?: Prisma.FloatFilter<"SensorLog"> | number;
    createdAt?: Prisma.DateTimeFilter<"SensorLog"> | Date | string;
};
export type SensorLogOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    airTempK?: Prisma.SortOrderInput | Prisma.SortOrder;
    machineTempK?: Prisma.SortOrderInput | Prisma.SortOrder;
    toolWear?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SensorLogWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.SensorLogWhereInput | Prisma.SensorLogWhereInput[];
    OR?: Prisma.SensorLogWhereInput[];
    NOT?: Prisma.SensorLogWhereInput | Prisma.SensorLogWhereInput[];
    airTempK?: Prisma.FloatNullableFilter<"SensorLog"> | number | null;
    machineTempK?: Prisma.FloatNullableFilter<"SensorLog"> | number | null;
    toolWear?: Prisma.FloatFilter<"SensorLog"> | number;
    createdAt?: Prisma.DateTimeFilter<"SensorLog"> | Date | string;
}, "id">;
export type SensorLogOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    airTempK?: Prisma.SortOrderInput | Prisma.SortOrder;
    machineTempK?: Prisma.SortOrderInput | Prisma.SortOrder;
    toolWear?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.SensorLogCountOrderByAggregateInput;
    _avg?: Prisma.SensorLogAvgOrderByAggregateInput;
    _max?: Prisma.SensorLogMaxOrderByAggregateInput;
    _min?: Prisma.SensorLogMinOrderByAggregateInput;
    _sum?: Prisma.SensorLogSumOrderByAggregateInput;
};
export type SensorLogScalarWhereWithAggregatesInput = {
    AND?: Prisma.SensorLogScalarWhereWithAggregatesInput | Prisma.SensorLogScalarWhereWithAggregatesInput[];
    OR?: Prisma.SensorLogScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SensorLogScalarWhereWithAggregatesInput | Prisma.SensorLogScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"SensorLog"> | number;
    airTempK?: Prisma.FloatNullableWithAggregatesFilter<"SensorLog"> | number | null;
    machineTempK?: Prisma.FloatNullableWithAggregatesFilter<"SensorLog"> | number | null;
    toolWear?: Prisma.FloatWithAggregatesFilter<"SensorLog"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SensorLog"> | Date | string;
};
export type SensorLogCreateInput = {
    airTempK?: number | null;
    machineTempK?: number | null;
    toolWear: number;
    createdAt?: Date | string;
};
export type SensorLogUncheckedCreateInput = {
    id?: number;
    airTempK?: number | null;
    machineTempK?: number | null;
    toolWear: number;
    createdAt?: Date | string;
};
export type SensorLogUpdateInput = {
    airTempK?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    machineTempK?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    toolWear?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SensorLogUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    airTempK?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    machineTempK?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    toolWear?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SensorLogCreateManyInput = {
    id?: number;
    airTempK?: number | null;
    machineTempK?: number | null;
    toolWear: number;
    createdAt?: Date | string;
};
export type SensorLogUpdateManyMutationInput = {
    airTempK?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    machineTempK?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    toolWear?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SensorLogUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    airTempK?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    machineTempK?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    toolWear?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SensorLogCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    airTempK?: Prisma.SortOrder;
    machineTempK?: Prisma.SortOrder;
    toolWear?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SensorLogAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    airTempK?: Prisma.SortOrder;
    machineTempK?: Prisma.SortOrder;
    toolWear?: Prisma.SortOrder;
};
export type SensorLogMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    airTempK?: Prisma.SortOrder;
    machineTempK?: Prisma.SortOrder;
    toolWear?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SensorLogMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    airTempK?: Prisma.SortOrder;
    machineTempK?: Prisma.SortOrder;
    toolWear?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type SensorLogSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    airTempK?: Prisma.SortOrder;
    machineTempK?: Prisma.SortOrder;
    toolWear?: Prisma.SortOrder;
};
export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type SensorLogSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    airTempK?: boolean;
    machineTempK?: boolean;
    toolWear?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["sensorLog"]>;
export type SensorLogSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    airTempK?: boolean;
    machineTempK?: boolean;
    toolWear?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["sensorLog"]>;
export type SensorLogSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    airTempK?: boolean;
    machineTempK?: boolean;
    toolWear?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["sensorLog"]>;
export type SensorLogSelectScalar = {
    id?: boolean;
    airTempK?: boolean;
    machineTempK?: boolean;
    toolWear?: boolean;
    createdAt?: boolean;
};
export type SensorLogOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "airTempK" | "machineTempK" | "toolWear" | "createdAt", ExtArgs["result"]["sensorLog"]>;
export type $SensorLogPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SensorLog";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        airTempK: number | null;
        machineTempK: number | null;
        toolWear: number;
        createdAt: Date;
    }, ExtArgs["result"]["sensorLog"]>;
    composites: {};
};
export type SensorLogGetPayload<S extends boolean | null | undefined | SensorLogDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SensorLogPayload, S>;
export type SensorLogCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SensorLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SensorLogCountAggregateInputType | true;
};
export interface SensorLogDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SensorLog'];
        meta: {
            name: 'SensorLog';
        };
    };
    findUnique<T extends SensorLogFindUniqueArgs>(args: Prisma.SelectSubset<T, SensorLogFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SensorLogClient<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SensorLogFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SensorLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SensorLogClient<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SensorLogFindFirstArgs>(args?: Prisma.SelectSubset<T, SensorLogFindFirstArgs<ExtArgs>>): Prisma.Prisma__SensorLogClient<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SensorLogFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SensorLogFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SensorLogClient<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SensorLogFindManyArgs>(args?: Prisma.SelectSubset<T, SensorLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SensorLogCreateArgs>(args: Prisma.SelectSubset<T, SensorLogCreateArgs<ExtArgs>>): Prisma.Prisma__SensorLogClient<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SensorLogCreateManyArgs>(args?: Prisma.SelectSubset<T, SensorLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SensorLogCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SensorLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SensorLogDeleteArgs>(args: Prisma.SelectSubset<T, SensorLogDeleteArgs<ExtArgs>>): Prisma.Prisma__SensorLogClient<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SensorLogUpdateArgs>(args: Prisma.SelectSubset<T, SensorLogUpdateArgs<ExtArgs>>): Prisma.Prisma__SensorLogClient<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SensorLogDeleteManyArgs>(args?: Prisma.SelectSubset<T, SensorLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SensorLogUpdateManyArgs>(args: Prisma.SelectSubset<T, SensorLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SensorLogUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SensorLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SensorLogUpsertArgs>(args: Prisma.SelectSubset<T, SensorLogUpsertArgs<ExtArgs>>): Prisma.Prisma__SensorLogClient<runtime.Types.Result.GetResult<Prisma.$SensorLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SensorLogCountArgs>(args?: Prisma.Subset<T, SensorLogCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SensorLogCountAggregateOutputType> : number>;
    aggregate<T extends SensorLogAggregateArgs>(args: Prisma.Subset<T, SensorLogAggregateArgs>): Prisma.PrismaPromise<GetSensorLogAggregateType<T>>;
    groupBy<T extends SensorLogGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SensorLogGroupByArgs['orderBy'];
    } : {
        orderBy?: SensorLogGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SensorLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSensorLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SensorLogFieldRefs;
}
export interface Prisma__SensorLogClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SensorLogFieldRefs {
    readonly id: Prisma.FieldRef<"SensorLog", 'Int'>;
    readonly airTempK: Prisma.FieldRef<"SensorLog", 'Float'>;
    readonly machineTempK: Prisma.FieldRef<"SensorLog", 'Float'>;
    readonly toolWear: Prisma.FieldRef<"SensorLog", 'Float'>;
    readonly createdAt: Prisma.FieldRef<"SensorLog", 'DateTime'>;
}
export type SensorLogFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    where: Prisma.SensorLogWhereUniqueInput;
};
export type SensorLogFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    where: Prisma.SensorLogWhereUniqueInput;
};
export type SensorLogFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    where?: Prisma.SensorLogWhereInput;
    orderBy?: Prisma.SensorLogOrderByWithRelationInput | Prisma.SensorLogOrderByWithRelationInput[];
    cursor?: Prisma.SensorLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SensorLogScalarFieldEnum | Prisma.SensorLogScalarFieldEnum[];
};
export type SensorLogFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    where?: Prisma.SensorLogWhereInput;
    orderBy?: Prisma.SensorLogOrderByWithRelationInput | Prisma.SensorLogOrderByWithRelationInput[];
    cursor?: Prisma.SensorLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SensorLogScalarFieldEnum | Prisma.SensorLogScalarFieldEnum[];
};
export type SensorLogFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    where?: Prisma.SensorLogWhereInput;
    orderBy?: Prisma.SensorLogOrderByWithRelationInput | Prisma.SensorLogOrderByWithRelationInput[];
    cursor?: Prisma.SensorLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SensorLogScalarFieldEnum | Prisma.SensorLogScalarFieldEnum[];
};
export type SensorLogCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SensorLogCreateInput, Prisma.SensorLogUncheckedCreateInput>;
};
export type SensorLogCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SensorLogCreateManyInput | Prisma.SensorLogCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SensorLogCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    data: Prisma.SensorLogCreateManyInput | Prisma.SensorLogCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SensorLogUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SensorLogUpdateInput, Prisma.SensorLogUncheckedUpdateInput>;
    where: Prisma.SensorLogWhereUniqueInput;
};
export type SensorLogUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SensorLogUpdateManyMutationInput, Prisma.SensorLogUncheckedUpdateManyInput>;
    where?: Prisma.SensorLogWhereInput;
    limit?: number;
};
export type SensorLogUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SensorLogUpdateManyMutationInput, Prisma.SensorLogUncheckedUpdateManyInput>;
    where?: Prisma.SensorLogWhereInput;
    limit?: number;
};
export type SensorLogUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    where: Prisma.SensorLogWhereUniqueInput;
    create: Prisma.XOR<Prisma.SensorLogCreateInput, Prisma.SensorLogUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SensorLogUpdateInput, Prisma.SensorLogUncheckedUpdateInput>;
};
export type SensorLogDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
    where: Prisma.SensorLogWhereUniqueInput;
};
export type SensorLogDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SensorLogWhereInput;
    limit?: number;
};
export type SensorLogDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SensorLogSelect<ExtArgs> | null;
    omit?: Prisma.SensorLogOmit<ExtArgs> | null;
};
export {};
