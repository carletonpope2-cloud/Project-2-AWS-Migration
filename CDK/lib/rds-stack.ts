import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as rds from 'aws-cdk-lib/aws-rds';

interface RdsStackProps extends cdk.StackProps {
  vpc: ec2.Vpc;
}

export class RdsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: RdsStackProps) {
    super(scope, id, props);

    // RDS INSTANCE 1 IN AZ1
    const rdsInstance1 = new rds.DatabaseInstance(this, 'MyRDSInstance-AZ1', {
      engine: rds.DatabaseInstanceEngine.postgres({
        version: rds.PostgresEngineVersion.VER_19_6}),
      vpc: props.vpc,
      vpcSubnets: {
        subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
        availabilityZones: [props.vpc.availabilityZones[0]]},
        instanceType: ec2.InstanceType.of(ec2.InstanceClass.T3, ec2.InstanceSize.MICRO),
    });
    // RDS INSTANCE 2 IN AZ2
    const rdsInstance2 = new rds.DatabaseInstance(this, 'MyRDSInstance-AZ2', {
      engine: rds.DatabaseInstanceEngine.postgres({
        version: rds.PostgresEngineVersion.VER_19_6}),
      vpc: props.vpc,
      vpcSubnets: {
        subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
        availabilityZones: [props.vpc.availabilityZones[1]]},
        instanceType: ec2.InstanceType.of(ec2.InstanceClass.T3, ec2.InstanceSize.MICRO),
    });
    cdk.Tags.of(rdsInstance1).add('Name', 'MyRDSInstance-AZ1');
    cdk.Tags.of(rdsInstance2).add('Name', 'MyRDSInstance-AZ2');
  }
}